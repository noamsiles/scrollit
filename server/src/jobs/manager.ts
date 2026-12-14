import logger from '../utils/logger.js';

export const NINUTES_MS = 60000;

/**
 * Returns the tick function of one job. Each job gets its own lock, so a long
 * render never drops or delays a news poll or a summarize tick.
 *
 * A tick that fires while the same job is still running is not lost: it is
 * coalesced into one more run of THAT job right after the current one ends.
 * The returned tick never rejects (shutdown.ts treats an unhandled rejection
 * as fatal), and the lock is released in `finally` so one throw cannot block
 * the job forever.
 */
export const createJob = (name: string, func: () => Promise<void>) => {
	let running = false;
	let pending = false;

	const tick = async () => {
		if (running) {
			pending = true;
			return;
		}

		running = true;

		try {
			do {
				pending = false;
				try {
					await func();
				} catch (err) {
					logger.error(err, `Job ${name} failed`);
				}
			} while (pending);
		} finally {
			running = false;
		}
	};

	return tick;
};

export default createJob;
