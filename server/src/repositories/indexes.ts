import type { ObjectId } from 'mongodb';
import config from '../config/index.js';
import { getDB } from '../db/client.js';
import { type News, newStatuses } from '../types/collections/news.js';
import logger from '../utils/logger.js';
import { NEWS_COLLECTION } from './news.js';

type DuplicateGroup = {
	_id: number;
	docs: { _id: ObjectId; status: string; hasVideo: boolean }[];
};

const getNewsCollection = () => getDB(config.dbName).collection<News>(NEWS_COLLECTION);

/**
 * Removes duplicate stories (same properties.id) so the unique index can be
 * built. Keeps one document per id: the first published one with a video,
 * otherwise the oldest (lowest _id). Returns the number of removed documents.
 */
const removeDuplicateNews = async () => {
	const groups = await getNewsCollection()
		.aggregate<DuplicateGroup>(
			[
				{ $match: { 'properties.id': { $exists: true, $ne: null } } },
				{ $sort: { _id: 1 } },
				{
					$group: {
						_id: '$properties.id',
						docs: {
							$push: {
								_id: '$_id',
								status: '$status',
								hasVideo: { $ne: [{ $type: '$videoUrl' }, 'missing'] },
							},
						},
						count: { $sum: 1 },
					},
				},
				{ $match: { count: { $gt: 1 } } },
			],
			{ allowDiskUse: true },
		)
		.toArray();

	const idsToRemove = groups.flatMap(({ docs }) => {
		// Oldest first (ObjectId order), without relying on $push preserving $sort order.
		docs.sort((a, b) => a._id.toHexString().localeCompare(b._id.toHexString()));
		const keeper = docs.find((d) => d.status === newStatuses.Published && d.hasVideo) ?? docs[0]!;
		return docs.filter((d) => !d._id.equals(keeper._id)).map((d) => d._id);
	});

	if (!idsToRemove.length) return 0;

	const res = await getNewsCollection().deleteMany({ _id: { $in: idsToRemove } });
	return res.deletedCount;
};

/**
 * Runs once at startup. Never throws: a failure here is logged and the app
 * keeps running (inserts stay idempotent through the upsert in insertNews).
 */
export const ensureIndexes = async () => {
	try {
		const removed = await removeDuplicateNews();
		logger.info(`Removed ${removed} duplicate news documents`);
	} catch (err) {
		logger.error(err, 'Unable to remove duplicate news documents');
	}

	try {
		await getNewsCollection().createIndex({ 'properties.id': 1 }, { unique: true });
		logger.info('News unique index on properties.id is ready');
	} catch (err) {
		logger.error(err, 'Unable to create unique index on news properties.id');
	}

	try {
		await getNewsCollection().createIndex({ status: 1, updatedAt: -1 });
		logger.info('News index on status + updatedAt is ready');
	} catch (err) {
		logger.error(err, 'Unable to create news index on status + updatedAt');
	}
};
