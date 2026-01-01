import alpacaDataReq from '../api/alpaca';
import { insertNews } from '../repositories/alpaca-news';
import type { AlpacaNewsParams, NewsRes } from '../types/news';
import logger from '../utils/logger';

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
		const symbolsParam = symbols?.length ? symbols.join(',') : undefined;
		const res = await fetchNews({ symbols: symbolsParam, limit });

		await insertNews(res.news);

		logger.info('News polled successfully!');
	} catch (err) {
		logger.error(err, 'Unable to poll news');
	}
};
