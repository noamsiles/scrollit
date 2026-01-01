import config from '../config';
import createReq from '.';

const alpacaDataReq = createReq(config.alpacaMarketDataUrl, {
	headers: {
		'APCA-API-KEY-ID': process.env.ALPACA_KEY_ID,
		'APCA-API-SECRET-KEY': process.env.ALPACA_SECRET_KEY,
	},
});

export default alpacaDataReq;
