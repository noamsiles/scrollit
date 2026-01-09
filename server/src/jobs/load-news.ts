import config from '../config/index.js';
import { ingestAlpacaNews } from '../services/fetch-news.js';
import logger from '../utils/logger.js';
import tick, { NINUTES_MS } from './manager.js';

let timer: ReturnType<typeof setInterval> | null = null;

export const startNewsPollingJob = async () => {
	logger.info('Start polling news job');

	await tick(ingestAlpacaNews);

	timer = setInterval(
		async () => await tick(ingestAlpacaNews),
		config.loadNewsIntevals * NINUTES_MS,
	);
};

export const stopNewsPolling = () => {
	if (!timer) return;
	clearInterval(timer);
	timer = null;
};
