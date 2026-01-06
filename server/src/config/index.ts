import dotenv from 'dotenv';

dotenv.config();

const config = {
	logLevel: process.env.LOG_LEVEL ?? 'info',
	dbUrl: process.env.DB_URL ?? 'mongodb://localhost:27017',
	dbName: process.env.DB_NAME ?? 'scrollit',
	port: Number(process.env.PORT ?? 3000),
	clientUrl: process.env.CLIENT_URL ?? 'http://localhost:5173',
	alpacaMarketDataUrl: process.env.ALPACA_MARKET_DATA_URL ?? 'https://data.alpaca.markets',
	alpacaKeyId: process.env.ALPACA_KEY_ID!,
	alpacaSecretKey: process.env.ALPACA_SECRET_KEY!,
	loadNewsIntevals: Number(process.env.LOAD_NEWS_INTERVALS ?? 3 * 60),
	hfAPIKey: process.env.HF_API_KEY!,
	hfModel: process.env.HF_MODEL ?? 'facebook/bart-large-cnn',
	maxPastTimeTosummerizeInMinutes: Number(process.env.MAX_PAST_TIME_TO_SUMMERIZE_IN_MINUTES ?? 180),
	summerizeIntevals: Number(process.env.SUMMERIZE_INTERVALS ?? 3 * 60),
	maxPastTimeToVideoInMinutes: Number(process.env.MAX_PAST_TIME_TO_VIDEO_IN_MINUTES ?? 180),
	videoIntevals: Number(process.env.VIDEO_INTERVALS ?? 3 * 60),
};

export default config;
