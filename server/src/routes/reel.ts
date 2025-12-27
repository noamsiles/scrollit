import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import insertNewReel from '../repositories/reel';
import { createReelSchema } from '../schemas/reel';
import type { CreateReel } from '../types/reel';

const reelRoutes = async (app: FastifyInstance) => {
	app
		.withTypeProvider<ZodTypeProvider>()
		.post('/', createReelSchema, async (req: FastifyRequest, reply: FastifyReply) => {
			try {
				const newReel = req.body as CreateReel;

				await insertNewReel(newReel);

				reply.code(201).send({ message: 'New reel created successfully!' });
			} catch (err) {
				reply.code(500).send({ message: 'New reel creation failed' });
			}
		});
};

export default reelRoutes;
