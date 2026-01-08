import path from 'node:path';
import cors from '@fastify/cors';
import fastifyStatic from '@fastify/static';
import fastify, { type FastifyReply, type FastifyRequest } from 'fastify';
import {
	serializerCompiler,
	validatorCompiler,
	type ZodTypeProvider,
} from 'fastify-type-provider-zod';
import config from './config';
import reqErrorHandler from './middlewares/req-error-handler';
import apiRoutes from './routes';
import logger from './utils/logger';

const app = fastify({ loggerInstance: logger })
	.setValidatorCompiler(validatorCompiler)
	.setSerializerCompiler(serializerCompiler)
	.withTypeProvider<ZodTypeProvider>();

app.setErrorHandler(reqErrorHandler);

app.register(cors, {
	origin: config.clientUrl,
});

app.register(fastifyStatic, {
	root: path.resolve(__dirname, '../public'),
	prefix: '/',
});

await app.register(apiRoutes, { prefix: '/api' });

app.get('/health', async (_request: FastifyRequest, reply: FastifyReply) => {
	reply.code(200).send({ message: 'Hello world!' });
});

app.get('/*', async (req, reply) => {
	if (req.raw.url?.startsWith('/api')) return reply.callNotFound();
	return reply.sendFile('app/index.html');
});

await app.ready();

export default app;
