import type { FastifyInstance } from 'fastify';
import reelRoutes from './reel.js';

const apiRoutes = async (app: FastifyInstance) => {
	await app.register(reelRoutes, { prefix: '/reels' });
};

export default apiRoutes;
