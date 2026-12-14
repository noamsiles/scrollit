import { alpacaDataReq } from '../api/alpaca.js';
import config from '../config/index.js';
import { insertNews } from '../repositories/news.js';
import type { AlpacaNewsParams, NewsRes } from '../types/news.js';
import logger from '../utils/logger.js';

const fetchNews = async (params: AlpacaNewsParams): Promise<NewsRes> => {
	try {
		const res = await alpacaDataReq.get('/v1beta1/news', { params });
		return res.data;
	} catch (err) {
		throw new Error(`Failed to request new from alpaca: ${err}`);
	}
};

export const ingestAlpacaNews = async (limit = 20, symbols?: string[]) => {
	try {
		// Falls back to the configured universe. Without a filter Alpaca returns
		// mostly micro-cap press releases; see config/symbols.ts.
		const list = symbols?.length ? symbols : config.alpacaSymbols;
		const symbolsParam = list.length ? list.join(',') : undefined;

		// Article text is requested through Alpaca's own API rather than scraped
		// from the publisher's site. Set ALPACA_INCLUDE_CONTENT=false to fall back
		// to headline + summary only.
		const res = await fetchNews({
			symbols: symbolsParam,
			limit,
			include_content: config.alpacaIncludeContent,
			exclude_contentless: config.alpacaExcludeContentless,
		});

		await insertNews(res.news);

		logger.info('News polled successfully!');
	} catch (err) {
		logger.error(err, 'Unable to poll news');
	}
};
