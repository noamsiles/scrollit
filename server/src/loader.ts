import { StartDB } from './db/client';
import { startNewsPollingJob } from './jobs/load-news';
import { startSummerizeJob } from './jobs/summerize';
import { StartServer } from './server';

const loadProgram = async () => {
	try {
		await StartDB();
		await StartServer();
		await startNewsPollingJob();
		await startSummerizeJob();
	} catch (err) {
		throw new Error(`failed to load program: ${err}`);
	}
};

export default loadProgram;
