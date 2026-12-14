import config from '../config/index.js';
import handleSummeries from '../services/summerize/handle-summeries.js';
import logger from '../utils/logger.js';
import createJob, { NINUTES_MS } from './manager.js';

let timer: ReturnType<typeof setInterval> | null = null;

const tick = createJob('summerize', handleSummeries);

export const startSummerizeJob = async () => {
	logger.info('Start summerize job');

	void tick();

	timer = setInterval(tick, config.summerizeIntevals * NINUTES_MS);
};

export const stopSummerize = () => {
	if (!timer) return;
	clearInterval(timer);
	timer = null;
};
