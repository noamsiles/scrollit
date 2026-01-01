import { StartDB } from './db/client';
import { startNewsPollingJob } from './jobs/load-news';
import { StartServer } from './server';

const loadProgram = async () => {
	try {
		await StartDB();
		await StartServer();
		await startNewsPollingJob();
	} catch (err) {
		throw new Error(`failed to load program: ${err}`);
	}
};

export default loadProgram;
