import config from '../config';
import createReq from '.';

export const alpacaDataReq = createReq(config.alpacaMarketDataUrl, {
	headers: {
		'APCA-API-KEY-ID': process.env.ALPACA_KEY_ID,
		'APCA-API-SECRET-KEY': process.env.ALPACA_SECRET_KEY,
	},
});

export const alpacaSourceSiteReq = createReq('', {
	maxRedirects: 5,
	headers: {
		'User-Agent':
			'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36',
		Accept: 'text/html,application/xhtml+xml',
	},
	responseType: 'text',
	validateStatus: (s: number) => s >= 200 && s < 400,
});
