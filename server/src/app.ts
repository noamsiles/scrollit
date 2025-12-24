import fastify, { type FastifyReply, type FastifyRequest } from 'fastify';
import {
	serializerCompiler,
	validatorCompiler,
	type ZodTypeProvider,
} from 'fastify-type-provider-zod';

import logger from './utils/logger';

const app = fastify({ loggerInstance: logger })
	.setValidatorCompiler(validatorCompiler)
	.setSerializerCompiler(serializerCompiler)
	.withTypeProvider<ZodTypeProvider>();

app.get('/health', async (_request: FastifyRequest, reply: FastifyReply) => {
	reply.code(200).send({ message: 'Hello world!' });
});

await app.ready();

export default app;
