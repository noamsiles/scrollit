import z from 'zod';
import { newStatuses } from '../types/collections/news.js';

export const reelBody = z.object({
	id: z.string(),
	headline: z.string().min(3),
	tickers: z.array(z.string().min(1)).min(1),
	playbackUrl: z.url(),
	status: z.enum(Object.values(newStatuses)).default(newStatuses.Published),
	publishedAt: z.date('iso'),
});

export const getReelsQuery = z.object({
	cursor: z.string().optional(),
	limit: z.coerce.number().min(1).max(20).default(10),
});

export const getReelsSchema = {
	schema: {
		querystring: getReelsQuery,
		description: 'Get reels',
		response: {
			200: z.object({
				items: z.array(reelBody),
				nextCursor: z.base64().or(z.undefined()),
			}),
		},
	},
};

export const getReelsByIdSchema = {
	schema: {
		params: z.object({ id: z.string() }),
		description: 'Get reels by Id',
		response: {
			200: reelBody,
		},
	},
};
