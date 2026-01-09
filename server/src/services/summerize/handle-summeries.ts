import config from '../../config/index.js';
import { NINUTES_MS } from '../../jobs/manager.js';
import { findNews, updateCaptionOfNew, updateNewsStatus } from '../../repositories/news.js';
import { newStatuses } from '../../types/collections/news.js';
import logger from '../../utils/logger.js';
import summarizeNewsItem from './fetch-summeries.js';

const handleSummeries = async () => {
	try {
		const now = new Date();
		const since = new Date(now.getTime() - config.maxPastTimeTosummerizeInMinutes * NINUTES_MS);

		const claimed = await updateNewsStatus(
			{
				status: newStatuses.New,
				updatedAt: { $gte: since },
				caption: { $exists: false },
			},
			newStatuses.VideoPending,
		);

		if (!claimed) return;

		const newsToSummerize = await findNews({
			status: newStatuses.VideoPending,
			updatedAt: { $gte: now },
			caption: { $exists: false },
		});

		await Promise.all(
			newsToSummerize.map(async (n) => {
				try {
					const caption = await summarizeNewsItem(n.properties);
					await updateCaptionOfNew(n._id, caption);
				} catch (err) {
					logger.error(err, n._id.toString());
					await updateNewsStatus({ _id: n._id }, newStatuses.Failed);
				}
			}),
		);

		logger.info('Summerize completed!');
	} catch (err) {
		logger.error(err, 'Unable to handle summeries');
	}
};

export default handleSummeries;
