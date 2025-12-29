import path from 'node:path';
import cors from "@fastify/cors";
import fastifyStatic from '@fastify/static';
import fastify, { type FastifyReply, type FastifyRequest } from 'fastify';
import {
	serializerCompiler,
	validatorCompiler,
	type ZodTypeProvider,
} from 'fastify-type-provider-zod';
import apiRoutes from './routes';
import logger from './utils/logger';
import config from './config';
import reqErrorHandler from './middlewares/req-error-handler';

const app = fastify({ loggerInstance: logger })
	.setValidatorCompiler(validatorCompiler)
	.setSerializerCompiler(serializerCompiler)
	.withTypeProvider<ZodTypeProvider>();

app.setErrorHandler(reqErrorHandler)

app.register(fastifyStatic, {
	root: path.join(process.cwd(), 'public'),
	prefix: '/public/',
});

await app.register(apiRoutes, { prefix: '/api' });

app.get('/health', async (_request: FastifyRequest, reply: FastifyReply) => {
	reply.code(200).send({ message: 'Hello world!' });
});

await app.ready();

export default app;
