import dotenv from 'dotenv';
import { parseSymbols } from './symbols.js';

dotenv.config();

const config = {
	logLevel: process.env.LOG_LEVEL ?? 'info',
	dbUrl: process.env.DB_URL ?? 'mongodb://localhost:27017',
	dbName: process.env.DB_NAME ?? 'scrollit',
	port: Number(process.env.PORT ?? 3000),
	clientUrl: process.env.CLIENT_URL ?? 'http://localhost:5173',
	alpacaMarketDataUrl: process.env.ALPACA_MARKET_DATA_URL ?? 'https://data.alpaca.markets',
	// Which tickers the news feed covers. Empty array means no filter.
	// See symbols.ts for why filtering is on by default.
	alpacaSymbols: parseSymbols(process.env.ALPACA_SYMBOLS),
	alpacaKeyId: process.env.ALPACA_KEY_ID!,
	alpacaSecretKey: process.env.ALPACA_SECRET_KEY!,
	// Ask Alpaca's News API for the article body. OFF by default: the body 'might
	// contain HTML' per Alpaca's docs, and the caption fallback in
	// fetch-summeries.ts would put that raw HTML straight into the video. Strip
	// HTML before turning this on.
	alpacaIncludeContent: process.env.ALPACA_INCLUDE_CONTENT === 'true',
	alpacaExcludeContentless: process.env.ALPACA_EXCLUDE_CONTENTLESS === 'true',
	// Intervals are MINUTES: jobs/manager.ts multiplies by NINUTES_MS. The old
	// default of 3 * 60 read like seconds but meant 3 HOURS, so the feed sat
	// still between restarts. A value set in .env.server overrides this.
	loadNewsIntevals: Number(process.env.LOAD_NEWS_INTERVALS ?? 3),
	hfAPIKey: process.env.HF_API_KEY!,
	hfModel: process.env.HF_MODEL ?? 'facebook/bart-large-cnn',
	maxPastTimeTosummerizeInMinutes: Number(process.env.MAX_PAST_TIME_TO_SUMMERIZE_IN_MINUTES ?? 180),
	summerizeIntevals: Number(process.env.SUMMERIZE_INTERVALS ?? 3),
	maxPastTimeToVideoInMinutes: Number(process.env.MAX_PAST_TIME_TO_VIDEO_IN_MINUTES ?? 180),
	videoIntevals: Number(process.env.VIDEO_INTERVALS ?? 3),
	// Headquarters photographs from Wikimedia Commons. Set to 'false' to use
	// only the CC0 and public-domain ones and skip every share-alike photo; see
	// config/stock-images.ts for why that choice is open.
	reelImagesShareAlike: process.env.REEL_IMAGES_SHARE_ALIKE !== 'false',
};

export default config;
