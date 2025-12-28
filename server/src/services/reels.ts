import { type Filter, ObjectId, type Sort } from 'mongodb';
import { findReels } from '../repositories/reel';
import { statuses } from '../schemas/reel';
import type { Reel } from '../types/collections/reels';
import type { GetReelsReq } from '../types/reel';
import { decode, encode } from '../utils/encoding';

export const getReels = async (reelsReq: GetReelsReq) => {
	let filter: Filter<Reel> = { status: statuses.Published };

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

	const sort: Sort = { publishedAt: -1, _id: -1 };

	const docs = await findReels(filter, sort, reelsReq.limit + 1);

	const hasMore = docs.length > reelsReq.limit;
	const page = hasMore ? docs.slice(0, reelsReq.limit) : docs;

	const nextCursor =
		hasMore && page.length
			? encode({
					date: page[page.length - 1]!.publishedAt!.toISOString(),
					id: String(page[page.length - 1]!._id),
				})
			: undefined;

	const reformattedReels = page.map((r) => ({
		id: String(r._id),
		headline: r.headline,
		tickers: r.tickers,
		playbackUrl: r.playbackUrl,
		publishedAt: r.publishedAt,
	}));

	return { items: reformattedReels, nextCursor };
};
