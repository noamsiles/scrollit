import pino from 'pino';

import config from '../config/index.js';

const { logLevel } = config;

const logger = pino({
	level: logLevel,
	transport: {
		target: 'pino-pretty',
		options: {
			colorize: true,
		},
	},
});

export default logger;
