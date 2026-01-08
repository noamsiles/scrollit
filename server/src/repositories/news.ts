import { type Filter, ObjectId, type Sort } from 'mongodb';
import config from '../config';
import { createCollectionOperations } from '../db/operations';
import { type News, type newStatus, newStatuses } from '../types/collections/news';
import type { SingleNew } from '../types/news';

const { insertMany, findOne, findMany, updateOne, updateMany } = createCollectionOperations<News>(
	config.dbName,
	'news',
);

export const insertNews = async (news: SingleNew[]) => {
	const formattedNews = news.map((n) => ({
		properties: { ...n, created_at: new Date(n.created_at), updated_at: new Date(n.updated_at) },
		status: newStatuses.New,
	}));

	await insertMany(formattedNews);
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
