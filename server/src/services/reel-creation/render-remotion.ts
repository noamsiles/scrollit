import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import logger from '../../utils/logger.js';

export type ReelProps = {
	ticker: string;
	headline: string;
	caption: string;
	source: string;
	dateLabel: string;
	lang: 'he' | 'en';
	imageUrl?: string;
	imageCredit?: string;
};

/**
 * Bundling is slow (tens of seconds) and the result is reusable, so it happens
 * once per process. The promise is cached rather than the value so that
 * concurrent callers wait on the same bundle instead of starting several.
 */
let bundlePromise: Promise<string> | null = null;

const getBundle = () => {
	if (bundlePromise) return bundlePromise;

	bundlePromise = (async () => {
		// Built by the Dockerfile. Falls back to bundling at runtime for local
		// `npm run dev`, where the prebuilt directory does not exist.
		const prebuilt = path.join(process.cwd(), 'remotion-build');
		if (existsSync(path.join(prebuilt, 'index.html'))) {
			logger.info('Using prebuilt Remotion bundle');
			return prebuilt;
		}

		logger.info('Bundling Remotion compositions (first render only)');
		return bundle({
			entryPoint: path.join(process.cwd(), 'remotion', 'index.ts'),
			webpackOverride: (c) => c,
		});
	})().catch((err) => {
		// Let the next call retry rather than caching a failure forever.
		bundlePromise = null;
		throw err;
	});

	return bundlePromise;
};

/**
 * Renders one reel at 1080x1920. Throws on failure; the caller falls back to
 * the FFmpeg renderer.
 */
export const renderReelWithRemotion = async (outFile: string, props: ReelProps) => {
	const serveUrl = await getBundle();

	const composition = await selectComposition({
		serveUrl,
		id: 'NewsReel',
		inputProps: props,
	});

	await fs.mkdir(path.dirname(outFile), { recursive: true });

	await renderMedia({
		composition,
		serveUrl,
		codec: 'h264',
		outputLocation: outFile,
		inputProps: props,
		// Browsers, especially on mobile, are fussy about anything else.
		pixelFormat: 'yuv420p',
		// One render at a time: createVideos already loops serially, and each
		// extra worker is another Chrome process in a container.
		concurrency: 1,
		chromiumOptions: { enableMultiProcessOnLinux: true },
	});

	return outFile;
};

export default renderReelWithRemotion;
