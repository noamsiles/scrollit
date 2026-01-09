import { MongoClient } from 'mongodb';
import config from '../config/index.js';
import logger from '../utils/logger.js';

const { dbUrl } = config;
const client = new MongoClient(dbUrl);

export const StartDB = async () => {
	try {
		await client.connect();
		logger.info('Connected successfully to DB');
	} catch (err) {
		throw new Error(`Unable to connect to DB: ${err}`);
	}
};

export const closeDB = async () => {
	try {
		await client.close();
		logger.info('Successfully disconnected DB');
	} catch (err) {
		throw new Error(`Unable to disconnect DB: ${err}`);
	}
};

export const getDB = (dbName: string) => client.db(dbName);
