import config from '../config/index.js';
import createVideos from '../services/reel-creation/handle-creation.js';
import logger from '../utils/logger.js';
import createJob, { NINUTES_MS } from './manager.js';

let timer: ReturnType<typeof setInterval> | null = null;

const tick = createJob('videos creation', createVideos);

export const startvideosCreationJob = async () => {
	logger.info('Start videos creation job');

	// Not awaited: a slow first render must not hold up startup.
	void tick();

	timer = setInterval(tick, config.videoIntevals * NINUTES_MS);
};

export const stopVideosCreation = () => {
	if (!timer) return;
	clearInterval(timer);
	timer = null;
};
