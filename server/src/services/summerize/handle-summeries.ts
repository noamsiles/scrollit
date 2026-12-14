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
import summarizeNewsItem from './fetch-summeries.js';

/** Most items summarized in one tick; the rest wait for the next tick. */
const BATCH_SIZE = 20;
/** Summarizer calls in flight at once. */
const CONCURRENCY = 2;
const LEASE_MS = 10 * NINUTES_MS;

const handleSummeries = async () => {
	try {
		await migrateLegacyPending();
		await reapExpiredLeases(newStatuses.Summarizing, newStatuses.New);

		const since = new Date(Date.now() - config.maxPastTimeTosummerizeInMinutes * NINUTES_MS);
		const waiting: Filter<News> = { status: newStatuses.New, caption: { $exists: false } };

		await logSkippedBacklog('summerize', waiting, since);

		let slots = BATCH_SIZE;
		let done = 0;

		// Each worker claims one item at a time, so a lease only starts when the
		// item is actually being summarized.
		const worker = async () => {
			while (slots > 0) {
				slots--;

				const n = await claimNext(
					{ ...waiting, updatedAt: { $gte: since } },
					newStatuses.Summarizing,
					LEASE_MS,
					{ updatedAt: 1 },
				);
				if (!n) return;

				try {
					const caption = await summarizeNewsItem(n.properties);
					const saved = await completeLease(n._id, newStatuses.Summarizing, {
						caption,
						status: newStatuses.Summarized,
					});
					if (saved) done++;
				} catch (err) {
					logger.error(err, n._id.toString());
					await failLease(n._id, newStatuses.Summarizing);
				}
			}
		};

		const results = await Promise.allSettled(Array.from({ length: CONCURRENCY }, worker));
		for (const r of results) {
			if (r.status === 'rejected') logger.error(r.reason, 'Summerize worker stopped');
		}

		logger.info({ done }, 'Summerize completed!');
	} catch (err) {
		logger.error(err, 'Unable to handle summeries');
	}
};

export default handleSummeries;
