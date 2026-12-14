import config from '../config/index.js';
import { ingestAlpacaNews } from '../services/fetch-news.js';
import logger from '../utils/logger.js';
import createJob, { NINUTES_MS } from './manager.js';

let timer: ReturnType<typeof setInterval> | null = null;

const tick = createJob('news polling', ingestAlpacaNews);

export const startNewsPollingJob = async () => {
	logger.info('Start polling news job');

	void tick();

	timer = setInterval(tick, config.loadNewsIntevals * NINUTES_MS);
};

export const stopNewsPolling = () => {
	if (!timer) return;
	clearInterval(timer);
	timer = null;
};
