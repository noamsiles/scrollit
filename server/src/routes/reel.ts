import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { insertNewReel } from '../repositories/reel';
import { createReelSchema, getReelsSchema } from '../schemas/reel';
import { getReels } from '../services/reels';
import type { CreateReel, GetReelsQuery } from '../types/reel';

const reelRoutes = async (app: FastifyInstance) => {
	app
		.withTypeProvider<ZodTypeProvider>()
		.post('/', createReelSchema, async (req: FastifyRequest, reply: FastifyReply) => {
			try {
				const newReel = req.body as CreateReel;

				await insertNewReel(newReel);

				reply.code(201).send({ message: 'New reel created successfully!' });
			} catch (err) {
				reply.code(500).send({ message: `New reel creation failed: ${err}` });
			}
		});

	app
		.withTypeProvider<ZodTypeProvider>()
		.get('/', getReelsSchema, async (req: FastifyRequest, reply: FastifyReply) => {
			try {
				const res = await getReels(req.query as GetReelsQuery);

				reply.code(200).send(res);
			} catch (err) {
				reply.code(500).send({ message: `Failed to get reels: ${err}` });
			}
		});
};

export default reelRoutes;
