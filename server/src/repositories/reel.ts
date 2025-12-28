import type { Filter, Sort } from 'mongodb';
import config from '../config';
import { createCollectionOperations } from '../db/operations';
import type { Reel } from '../types/collections/reels';
import type { CreateReel } from '../types/reel';

const { insertOne, findMany } = createCollectionOperations<Reel>(config.dbName, 'reels');

export const insertNewReel = async (newReel: CreateReel) => {
	const publishedAt = newReel.publishedAt ? new Date(newReel.publishedAt) : new Date();
	const reelToInsert = { ...newReel, publishedAt };

	await insertOne(reelToInsert);
};

export const findReels = async (filter: Filter<Reel>, sort?: Sort, limit: number = 10) =>
	await findMany(filter, sort, limit);
