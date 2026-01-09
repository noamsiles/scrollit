import app from './app.js';
import config from './config/index.js';
import logger from './utils/logger.js';

export const StartServer = async () => {
	try {
		await app.listen({ port: config.port, host: '0.0.0.0' });
		logger.info('Server successfully connected');
	} catch (err) {
		throw new Error(`Unable to connect server: ${err}`);
	}
};

export const CloseServer = async () => {
	try {
		await app.close();
		logger.info('Server disconnected');
	} catch (err) {
		logger.error(err, 'Unable to disconnect server');
	}
};
