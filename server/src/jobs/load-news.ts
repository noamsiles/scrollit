import config from '../config';
import { ingestAlpacaNews } from '../services/fetch-news';
import logger from '../utils/logger';
import tick from './manager';

const milisecondInMinutes = 60000;
let timer: ReturnType<typeof setInterval> | null = null;

export const startNewsPollingJob = async () => {
	logger.info('Start polling news job');

	await tick(ingestAlpacaNews);

	timer = setInterval(
		async () => await tick(ingestAlpacaNews),
		config.loadNewsIntevals * milisecondInMinutes,
	);
};

export const stopNewsPolling = () => {
	if (!timer) return;
	clearInterval(timer);
	timer = null;
};
