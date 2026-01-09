import config from '../config/index.js';
import createReq from './index.js';

export const alpacaDataReq = createReq(config.alpacaMarketDataUrl, {
	headers: {
		'APCA-API-KEY-ID': process.env.ALPACA_KEY_ID,
		'APCA-API-SECRET-KEY': process.env.ALPACA_SECRET_KEY,
	},
});

const validateStatus = (s: number) => s >= 200 && s < 400;

export const alpacaSourceSiteReq = createReq('', {
	maxRedirects: 5,
	headers: {
		'User-Agent':
			'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36',
		Accept: 'text/html,application/xhtml+xml',
	},
	responseType: 'text',
	validateStatus,
});

export const downloadImage = createReq('', {
	headers: {
		'User-Agent':
			'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36',
		Accept: 'image/*,*/*;q=0.8',
	},
	responseType: 'arraybuffer',
	validateStatus,
});
