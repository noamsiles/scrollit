import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { getReelsByIdSchema, getReelsSchema } from '../schemas/reel.js';
import { getReels, getReelsById } from '../services/reels.js';

const reelRoutes = async (app: FastifyInstance) => {
	app
		.withTypeProvider<ZodTypeProvider>()
		.get('/', getReelsSchema, async (req: FastifyRequest, reply: FastifyReply) => {
			const res = await getReels(req);

			reply.code(200).send(res);
		});

	app.get('/:id', getReelsByIdSchema, async (req, reply) => {
		const res = await getReelsById(req);

		reply.code(200).send(res);
	});
};

export default reelRoutes;
