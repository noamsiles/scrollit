import { StartDB } from './db/client';
import { startvideosCreationJob } from './jobs/create-videos';
import { startNewsPollingJob } from './jobs/load-news';
import { startSummerizeJob } from './jobs/summerize';
import { StartServer } from './server';

const loadProgram = async () => {
	try {
		await StartDB();
		await StartServer();
		await startNewsPollingJob();
		await startSummerizeJob();
		await startvideosCreationJob();
	} catch (err) {
		throw new Error(`failed to load program: ${err}`);
	}
};

export default loadProgram;
