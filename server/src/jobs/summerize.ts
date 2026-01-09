import config from '../config/index.js';
import handleSummeries from '../services/summerize/handle-summeries.js';
import logger from '../utils/logger.js';
import tick, { NINUTES_MS } from './manager.js';

let timer: ReturnType<typeof setInterval> | null = null;

export const startSummerizeJob = async () => {
	logger.info('Start summerize job');

	await tick(handleSummeries);

	timer = setInterval(
		async () => await tick(handleSummeries),
		config.summerizeIntevals * NINUTES_MS,
	);
};

export const stopSummerize = () => {
	if (!timer) return;
	clearInterval(timer);
	timer = null;
};
