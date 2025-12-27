import config from '../config';
import { createCollectionOperations } from '../db/operations';
import { Reel } from '../types/collections/reels';
import type { CreateReel } from '../types/reel';

const { insertOne } = createCollectionOperations<Reel>(config.dbName, 'reels');

const insertNewReel = async (newReel: CreateReel) => {
	const publishedAt = newReel.publishedAt ? new Date(newReel.publishedAt) : new Date();
	const reelToInsert = { ...newReel, publishedAt };

	await insertOne(reelToInsert);
};

export default insertNewReel;
