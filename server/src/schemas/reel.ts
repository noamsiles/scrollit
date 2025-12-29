import z from 'zod';

export const statuses = {
	Published: 'published' as const,
	Draft: 'draft' as const,
};

export const createReelBody = z.object({
	headline: z.string().min(3),
	tickers: z.array(z.string().min(1)).min(1),
	playbackUrl: z.url(),
	status: z.enum(Object.values(statuses)).default(statuses.Published),
	publishedAt: z.iso.datetime().optional(),
});

export const createReelSchema = {
	schema: {
		body: createReelBody,
		description: 'Create new reel',
		response: {
			201: z.object({
				message: z.string(),
			}),
		},
	},
};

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
				items: z.array(createReelBody.extend({ id: z.string(), publishedAt: z.date('iso') })),
				nextCursor: z.base64().or(z.undefined()),
			}),
		},
	},
};
