import type { FastifyRequest } from 'fastify';
import { type Filter, ObjectId, type Sort, type WithId } from 'mongodb';
import { findNewById, findNews } from '../repositories/news.js';
import { type News, newStatuses } from '../types/collections/news.js';
import type { GetReelsQuery } from '../types/reel.js';
import { decode, encode } from '../utils/encoding.js';

const convertNewToReel = (news: WithId<News>, videoUrl: string) => ({
	id: String(news._id),
	headline: news.properties.headline,
	tickers: news.properties.symbols,
	playbackUrl: videoUrl,
	publishedAt: news.updatedAt,
	caption: news.caption,
	// Coerced to undefined: zod .optional() rejects the empty strings Alpaca
	// can return, which would fail serialization for the entire response.
	source: news.properties.source || undefined,
	sourceUrl: news.properties.url || undefined,
	posterUrl: undefined,
});

export const getReels = async (req: FastifyRequest) => {
	try {
		const reelsReq = req.query as GetReelsQuery;

		let filter: Filter<News> = { status: newStatuses.Published, videoUrl: { $exists: true } };

		if (reelsReq.cursor) {
			const { date, id }: { date: string; id: string } = decode(reelsReq.cursor);

			// Must match the sort below (updatedAt, then _id as tie-breaker). publishedAt
			// only exists in the API response, it is not a stored field.
			filter = {
				...filter,
				$or: [
					{ updatedAt: { $lt: new Date(date) } },
					{ updatedAt: new Date(date), _id: { $lt: new ObjectId(id) } },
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

		const reformattedReels = page.map((r) =>
			convertNewToReel(r, `${req.protocol}://${req.host}${r.videoUrl}`),
		);

		return { items: reformattedReels, nextCursor };
	} catch (err) {
		throw new Error(`Failed to get reels: ${err}`);
	}
};

export const getReelsById = async (req: FastifyRequest) => {
	const { id } = req.params as { id: string };
	try {
		const doc = await findNewById(id);
		if (!doc) throw new Error(`Reel: ${id} not found`);

		const videoUrl = `${req.protocol}://${req.host}${doc.videoUrl}`;

		return convertNewToReel(doc, videoUrl);
	} catch (err) {
		throw new Error(`Unable to get reel ${id} because: ${err}`);
	}
};
