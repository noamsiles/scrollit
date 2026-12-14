import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import config from '../../config/index.js';
import { imageFor } from '../../config/stock-images.js';
import logger from '../../utils/logger.js';

const CACHE_DIR = path.join(process.cwd(), 'public', 'stock');

/** Commons asks that automated clients identify themselves. */
const UA = 'scrollit/0.1 (stock reel generator)';

export type ReelImage = { url: string; credit: string };

/**
 * Returns a locally cached headquarters photograph for a ticker, served over
 * the server's own static route so the renderer never fetches from Commons
 * mid-render, plus the credit line the licence requires.
 *
 * Returns undefined when there is no photo for the ticker, when the only photo
 * is share-alike and that is switched off, or when the download fails. The
 * caller then falls back to the designed background.
 */
export const getStockImage = async (ticker: string): Promise<ReelImage | undefined> => {
	if (!ticker) return undefined;

	const entry = imageFor(ticker, config.reelImagesShareAlike);
	if (!entry) return undefined;

	const file = path.join(CACHE_DIR, `${ticker}.jpg`);
	const served = `http://127.0.0.1:${config.port}/stock/${ticker}.jpg`;
	// CC BY and CC BY-SA both require naming the author; CC0 and public domain
	// do not, but crediting them anyway costs nothing and is good manners.
	const credit = `${entry.artist || 'Wikimedia Commons'} / ${entry.licence}`;

	if (existsSync(file)) return { url: served, credit };

	try {
		const res = await fetch(entry.url, { headers: { 'User-Agent': UA } });
		if (!res.ok) throw new Error(`HTTP ${res.status}`);

		const buf = Buffer.from(await res.arrayBuffer());
		// A few bytes of HTML would be an error page, not a photograph.
		if (buf.length < 5000) throw new Error(`suspiciously small: ${buf.length} bytes`);

		await fs.mkdir(CACHE_DIR, { recursive: true });
		await fs.writeFile(file, buf);
		logger.info({ ticker, bytes: buf.length }, 'Cached stock photograph');
		return { url: served, credit };
	} catch (err) {
		logger.warn({ err, ticker }, 'Could not fetch stock photograph, using the designed background');
		return undefined;
	}
};

export default getStockImage;
