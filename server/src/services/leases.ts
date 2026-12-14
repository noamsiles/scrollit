import type { Filter, ObjectId, Sort } from 'mongodb';
import config from '../config/index.js';
import { getDB } from '../db/client.js';
import { type News, type newStatus, newStatuses } from '../types/collections/news.js';
import logger from '../utils/logger.js';

/**
 * Leases for the pipeline stages. An item being worked on sits in its own
 * in-progress status (`summarizing`, `rendering`) with `leasedUntil` set. If the
 * process dies mid-stage, the reaper returns the item to the stage before it
 * once the lease has run out, instead of leaving it locked forever.
 *
 * Talks to the collection directly because db/operations.ts only offers $set
 * (no findOneAndUpdate, $unset, $inc or count). Claim and reap deliberately do
 * not touch `updatedAt`: the `since` windows measure how long an item has been
 * waiting for its stage, and a crash must not restart that clock.
 */

/** Claims of one stage before an item that keeps crashing the process is marked failed. */
const MAX_ATTEMPTS = 3;

const news = () => getDB(config.dbName).collection<News>('news');

let legacyMigrated = false;

/**
 * Items left in the old shared `video_pending` lock: with a caption they go
 * back to `summarized`, without one back to `new`. Runs once per process.
 */
export const migrateLegacyPending = async () => {
	if (legacyMigrated) return;

	const toSummarized = await news().updateMany(
		{ status: newStatuses.VideoPending, caption: { $exists: true, $ne: '' } },
		{ $set: { status: newStatuses.Summarized }, $unset: { leasedUntil: '', attempts: '' } },
	);
	// The rest have no usable caption. Unset an empty one, or the summarize
	// claim (caption must not exist) would never pick the item up.
	const toNew = await news().updateMany(
		{ status: newStatuses.VideoPending },
		{ $set: { status: newStatuses.New }, $unset: { caption: '', leasedUntil: '', attempts: '' } },
	);

	legacyMigrated = true;

	if (toSummarized.modifiedCount || toNew.modifiedCount) {
		logger.info(
			{ toSummarized: toSummarized.modifiedCount, toNew: toNew.modifiedCount },
			'Migrated legacy video_pending items',
		);
	}
};

/**
 * Returns items whose lease ran out from `inProgress` to `previous`, or marks
 * them failed once they used up their attempts. Call it only from the job that
 * owns `inProgress`, at the start of its tick: the per-job lock then
 * guarantees no live worker of that job still holds one of these leases.
 */
export const reapExpiredLeases = async (inProgress: newStatus, previous: newStatus) => {
	const now = new Date();
	const expired: Filter<News> = { status: inProgress, leasedUntil: { $lt: now } };

	const failed = await news().updateMany(
		{ ...expired, attempts: { $gte: MAX_ATTEMPTS } },
		{ $set: { status: newStatuses.Failed, updatedAt: now }, $unset: { leasedUntil: '' } },
	);
	const released = await news().updateMany(expired, {
		$set: { status: previous },
		$unset: { leasedUntil: '' },
	});

	if (failed.modifiedCount || released.modifiedCount) {
		logger.warn(
			{ inProgress, released: released.modifiedCount, failed: failed.modifiedCount },
			'Reaped expired leases',
		);
	}
};

/** Logs how many items the `since` window leaves out, so a dropped backlog is visible. */
export const logSkippedBacklog = async (stage: string, filter: Filter<News>, since: Date) => {
	const skipped = await news().countDocuments({ ...filter, updatedAt: { $lt: since } });

	if (skipped) {
		logger.warn({ stage, skipped, since }, 'Items older than the time window are skipped');
	}
};

/** Atomically moves one item matching `filter` to `inProgress` and leases it. */
export const claimNext = async (
	filter: Filter<News>,
	inProgress: newStatus,
	leaseMs: number,
	sort: Sort,
) =>
	await news().findOneAndUpdate(
		filter,
		{
			$set: { status: inProgress, leasedUntil: new Date(Date.now() + leaseMs) },
			$inc: { attempts: 1 },
		},
		{ sort, returnDocument: 'after' },
	);

/**
 * Finishes a stage: writes the result and the next status and frees the lease.
 * Only matches while the item is still `inProgress`, so a reaped item is not
 * overwritten. Returns false when it no longer held the lease.
 */
export const completeLease = async (
	id: ObjectId,
	inProgress: newStatus,
	update: Partial<Pick<News, 'status' | 'caption' | 'videoUrl'>>,
) => {
	const res = await news().updateOne(
		{ _id: id, status: inProgress },
		{ $set: { ...update, updatedAt: new Date() }, $unset: { leasedUntil: '', attempts: '' } },
	);

	if (!res.matchedCount) logger.warn({ id, inProgress }, 'Lease lost before the result was saved');

	return res.matchedCount > 0;
};

/**
 * Marks an item failed and frees its lease. Never throws: if the write fails
 * the item keeps its lease and the reaper frees it later.
 */
export const failLease = async (id: ObjectId, inProgress: newStatus) => {
	try {
		await news().updateOne(
			{ _id: id, status: inProgress },
			{ $set: { status: newStatuses.Failed, updatedAt: new Date() }, $unset: { leasedUntil: '' } },
		);
	} catch (err) {
		logger.error(err, `Unable to mark ${id.toString()} as failed; the reaper will release it`);
	}
};
