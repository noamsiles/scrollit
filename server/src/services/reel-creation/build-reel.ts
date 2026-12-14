import { existsSync } from 'node:fs';
import path from 'node:path';
import type { News } from '../../types/collections/news.js';
import logger from '../../utils/logger.js';
import createReelVideo from './create-reel.js';
import renderReelWithRemotion from './render-remotion.js';
import getStockImage from './stock-image.js';

/**
 * Bumped when the look of the reel changes. The filename carries it so a new
 * renderer produces a new file instead of being skipped by the
 * "already exists" check, and so the old files stay on disk.
 */
const RENDER_VERSION = 'v4';

const dateLabel = (d?: Date) => {
	const date = d instanceof Date && !Number.isNaN(d.valueOf()) ? d : new Date();
	return `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()}`;
};

/**
 * Builds the reel for one news item.
 *
 * Remotion renders the designed 1080x1920 layout and is the only path that can
 * show Hebrew correctly: FFmpeg drawtext reorders a line that mixes Hebrew with
 * Latin tokens ("דיווח 8-K" came out "8 חוויד-K" in testing) and has no way to
 * express a bidi isolate. FFmpeg stays as the fallback so a render failure
 * degrades the look instead of losing the item, the same principle as the
 * summarizer fallback.
 */
export const buildReel = async (doc: News & { _id: unknown }) => {
	const id = String(doc._id);
	const prop = doc.properties;
	const caption = doc.caption ?? '';

	const reelsDir = path.join(process.cwd(), 'public', 'reels');
	const fileName = `${id}.${RENDER_VERSION}.mp4`;
	const outFile = path.join(reelsDir, fileName);
	const outUrl = `/reels/${fileName}`;

	if (existsSync(outFile)) return outUrl;

	const ticker = prop.symbols?.[0] ?? '';
	const photo = await getStockImage(ticker);

	try {
		await renderReelWithRemotion(outFile, {
			ticker,
			headline: prop.headline ?? '',
			caption,
			source: prop.source || 'unknown',
			dateLabel: dateLabel(prop.created_at),
			// English until a translation route is chosen. The layout already
			// handles 'he'; only the text is missing.
			lang: 'en',
			imageUrl: photo?.url,
			imageCredit: photo?.credit,
		});

		return outUrl;
	} catch (err) {
		logger.warn({ err }, 'Remotion render failed, falling back to FFmpeg');
		const imageUrl = prop.images?.length ? (prop.images[0]?.url ?? undefined) : undefined;
		return createReelVideo(id, caption, imageUrl);
	}
};

export default buildReel;
