import path from 'node:path';
import cors from '@fastify/cors';
import fastifyStatic from '@fastify/static';
import fastify, { type FastifyReply, type FastifyRequest } from 'fastify';
import {
	serializerCompiler,
	validatorCompiler,
	type ZodTypeProvider,
} from 'fastify-type-provider-zod';
import config from './config/index.js';
import reqErrorHandler from './middlewares/req-error-handler.js';
import apiRoutes from './routes/index.js';
import logger from './utils/logger.js';

const app = fastify({ loggerInstance: logger })
	.setValidatorCompiler(validatorCompiler)
	.setSerializerCompiler(serializerCompiler)
	.withTypeProvider<ZodTypeProvider>();

app.setErrorHandler(reqErrorHandler);

app.register(cors, {
	origin: config.clientUrl,
});

app.register(fastifyStatic, {
	root: path.resolve(process.cwd(), 'public'),
});

await app.register(apiRoutes, { prefix: '/api' });

app.get('/health', async (_request: FastifyRequest, reply: FastifyReply) => {
	reply.code(200).send({ message: 'Hello world!' });
});

app.setNotFoundHandler((req, reply) => {
	const url = req.raw.url ?? '/';

	// keep API and reels as 404
	if (url.startsWith('/api') || url.startsWith('/reels')) {
		return reply.code(404).send('404 Not Found');
	}

	// serve SPA entry
	return reply.sendFile('index.html');
});

await app.ready();

export default app;
