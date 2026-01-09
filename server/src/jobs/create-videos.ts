import config from '../config/index.js';
import createVideos from '../services/reel-creation/handle-creation.js';
import logger from '../utils/logger.js';
import tick, { NINUTES_MS } from './manager.js';

let timer: ReturnType<typeof setInterval> | null = null;

export const startvideosCreationJob = async () => {
	logger.info('Start videos creation job');

	await tick(createVideos);

	timer = setInterval(async () => await tick(createVideos), config.videoIntevals * NINUTES_MS);
};

export const stopVideosCreation = () => {
	if (!timer) return;
	clearInterval(timer);
	timer = null;
};
