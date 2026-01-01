import config from '../config';
import { createCollectionOperations } from '../db/operations';
import type { AlpacaNews } from '../types/collections/alpaca-news';
import type { SingleNew } from '../types/news';

const { insertMany } = createCollectionOperations<AlpacaNews>(config.dbName, 'alpaca-news');

export const insertNews = async (news: SingleNew[]) => {
	const formattedNews = news.map((n) => ({
		properties: { ...n, created_at: new Date(n.created_at), updated_at: new Date(n.updated_at) },
		status: 'new' as const,
		createdAt: new Date(),
	}));

	await insertMany(formattedNews);
};
