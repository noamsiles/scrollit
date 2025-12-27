import z from 'zod';

export const createReelBody = z.object({
	headline: z.string().min(3),
	tickers: z.array(z.string().min(1)).min(1),
	playbackUrl: z.url(),
	status: z.enum(['published', 'draft']).default('published'),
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
