import type { FastifyRequest } from 'fastify';
import { type Filter, ObjectId, type Sort } from 'mongodb';
import { findNews } from '../repositories/news';
import { type News, newStatuses } from '../types/collections/news';
import type { GetReelsQuery } from '../types/reel';
import { decode, encode } from '../utils/encoding';

export const getReels = async (req: FastifyRequest) => {
	const reelsReq = req.query as GetReelsQuery;

	let filter: Filter<News> = { status: newStatuses.Published, videoUrl: { $exists: true } };

	if (reelsReq.cursor) {
		const { date, id }: { date: string; id: string } = decode(reelsReq.cursor);

		filter = {
			...filter,
			$or: [
				{ publishedAt: { $lt: new Date(date) } },
				{ publishedAt: new Date(date), _id: { $lt: new ObjectId(id) } },
			],
		};
	}

	const sort: Sort = { updatedAt: -1, _id: -1 };

	const docs = await findNews(filter, sort, reelsReq.limit + 1);

	const hasMore = docs.length > reelsReq.limit;
	const page = hasMore ? docs.slice(0, reelsReq.limit) : docs;

	const nextCursor =
		hasMore && page.length
			? encode({
					date: page[page.length - 1]!.updatedAt!.toISOString(),
					id: String(page[page.length - 1]!._id),
				})
			: undefined;

	const reformattedReels = page.map((r) => ({
		id: String(r._id),
		headline: r.properties.headline,
		tickers: r.properties.symbols,
		playbackUrl: `${req.protocol}://${req.host}${r.videoUrl}`,
		publishedAt: r.updatedAt,
	}));

	return { items: reformattedReels, nextCursor };
};
