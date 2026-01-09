import type { FastifyReply, FastifyRequest } from 'fastify';
import { ZodError } from 'zod';
import logger from '../utils/logger.js';

const reqErrorHandler = (err: Error, _req: FastifyRequest, reply: FastifyReply) => {
	if (err instanceof ZodError) {
		return reply.status(400).send({
			message: `Validation failed: ${err}`,
		});
	} else if (err.message.includes('not found')) {
		return reply.status(404).send({
			message: err.message,
		});
	} else {
		logger.error(err);
		reply.status(500).send({
			message: 'Internal Server Error',
		});
	}
};

export default reqErrorHandler;
