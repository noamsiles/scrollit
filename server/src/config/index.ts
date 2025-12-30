import dotenv from 'dotenv';

dotenv.config();

const config = {
	logLevel: process.env.LOG_LEVEL ?? 'info',
	dbUrl: process.env.DB_URL ?? 'mongodb://localhost:27017',
	dbName: process.env.DB_NAME ?? 'scrollit',
	port: Number(process.env.PORT ?? 3000),
	clientUrl: process.env.CLIENT_URL ?? 'http://localhost:5173',
};

export default config;
