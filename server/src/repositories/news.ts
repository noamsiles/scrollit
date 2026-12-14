import { type AnyBulkWriteOperation, type Filter, ObjectId, type Sort } from 'mongodb';
import config from '../config/index.js';
import { getDB } from '../db/client.js';
import { createCollectionOperations } from '../db/operations.js';
import { type News, type newStatus, newStatuses } from '../types/collections/news.js';
import type { SingleNew } from '../types/news.js';

export const NEWS_COLLECTION = 'news';

const { findOne, findMany, updateOne, updateMany } = createCollectionOperations<News>(
	config.dbName,
	NEWS_COLLECTION,
);

const getNewsCollection = () => getDB(config.dbName).collection<News>(NEWS_COLLECTION);

/**
 * Idempotent: Alpaca returns the latest N items on every poll, so most of them
 * are already stored. Upserting by the Alpaca id with $setOnInsert inserts only
 * unseen stories and never touches existing ones (status, caption, video).
 * Returns the number of newly inserted stories.
 */
export const insertNews = async (news: SingleNew[]) => {
	if (!news.length) return 0;

	const now = new Date();
	const operations: AnyBulkWriteOperation<News>[] = news.map((n) => ({
		updateOne: {
			filter: { 'properties.id': n.id },
			update: {
				$setOnInsert: {
					properties: {
						...n,
						created_at: new Date(n.created_at),
						updated_at: new Date(n.updated_at),
					},
					status: newStatuses.New,
					createdAt: now,
					updatedAt: now,
				},
			},
			upsert: true,
		},
	}));

	const res = await getNewsCollection().bulkWrite(operations, { ordered: false });
	return res.upsertedCount;
};

export const findNewById = async (id: string) => await findOne({ _id: new ObjectId(id) });

export const findNews = async (filter: Filter<News>, sort?: Sort, limit?: number) =>
	await findMany(filter, sort, limit);

export const updateNewsStatus = async (filter: Filter<News>, status: newStatus) =>
	await updateMany(filter, { status });

export const updateCaptionOfNew = async (id: ObjectId, caption: string) =>
	await updateOne({ _id: id }, { caption, status: newStatuses.Summarized });

export const updateVideoOfNew = async (id: ObjectId, videoUrl: string) =>
	await updateOne({ _id: id }, { videoUrl, status: newStatuses.Published });
