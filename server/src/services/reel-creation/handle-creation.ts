import type { Filter } from 'mongodb';
import config from '../../config/index.js';
import { NINUTES_MS } from '../../jobs/manager.js';
import { type News, newStatuses } from '../../types/collections/news.js';
import logger from '../../utils/logger.js';
import {
	claimNext,
	completeLease,
	failLease,
	logSkippedBacklog,
	migrateLegacyPending,
	reapExpiredLeases,
} from '../leases.js';
import buildReel from './build-reel.js';

/** Most reels rendered in one tick; the rest wait for the next tick. */
const BATCH_SIZE = 5;
/** Longer than one Remotion render (plus the FFmpeg fallback) can take. */
const LEASE_MS = 30 * NINUTES_MS;

export const createVideos = async () => {
	try {
		await migrateLegacyPending();
		await reapExpiredLeases(newStatuses.Rendering, newStatuses.Summarized);

		const since = new Date(Date.now() - config.maxPastTimeToVideoInMinutes * NINUTES_MS);
		const waiting: Filter<News> = {
			status: newStatuses.Summarized,
			caption: { $exists: true, $ne: '' },
		};

		await logSkippedBacklog('videos creation', waiting, since);

		let done = 0;

		// Renders run one at a time; claim each item only when its render starts.
		for (let i = 0; i < BATCH_SIZE; i++) {
			const doc = await claimNext(
				{ ...waiting, updatedAt: { $gte: since } },
				newStatuses.Rendering,
				LEASE_MS,
				{ updatedAt: -1 },
			);
			if (!doc) break;

			try {
				const videoUrl = await buildReel(doc);
				const saved = await completeLease(doc._id, newStatuses.Rendering, {
					videoUrl,
					status: newStatuses.Published,
				});
				if (saved) done++;
			} catch (err) {
				logger.error(err, doc._id.toString());
				await failLease(doc._id, newStatuses.Rendering);
			}
		}

		logger.info({ done }, 'Videos creation completed!');
	} catch (err) {
		logger.error(err, 'Unable to handle videos creation');
	}
};

export default createVideos;
