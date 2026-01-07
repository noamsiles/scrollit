import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { getReelsSchema } from '../schemas/reel';
import { getReels } from '../services/reels';

const reelRoutes = async (app: FastifyInstance) => {
	app
		.withTypeProvider<ZodTypeProvider>()
		.get('/', getReelsSchema, async (req: FastifyRequest, reply: FastifyReply) => {
			try {
				const res = await getReels(req);

				reply.code(200).send(res);
			} catch (err) {
				reply.code(500).send({ message: `Failed to get reels: ${err}` });
			}
		});
};

export default reelRoutes;
