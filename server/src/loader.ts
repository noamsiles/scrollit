import { StartDB } from './db/client.js';
import { startvideosCreationJob } from './jobs/create-videos.js';
import { startNewsPollingJob } from './jobs/load-news.js';
import { startSummerizeJob } from './jobs/summerize.js';
import { StartServer } from './server.js';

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
