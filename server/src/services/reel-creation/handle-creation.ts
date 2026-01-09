import config from '../../config/index.js';
import { NINUTES_MS } from '../../jobs/manager.js';
import { findNews, updateNewsStatus, updateVideoOfNew } from '../../repositories/news.js';
import { newStatuses } from '../../types/collections/news.js';
import logger from '../../utils/logger.js';
import createReelVideo from './create-reel.js';

export const createVideos = async () => {
	try {
		const now = new Date();
		const since = new Date(now.getTime() - config.maxPastTimeToVideoInMinutes * NINUTES_MS);

		const updated = await updateNewsStatus(
			{
				status: newStatuses.Summarized,
				caption: { $exists: true, $ne: '' },
				updatedAt: { $gte: since },
			},
			newStatuses.VideoPending,
		);

		if (!updated) return;

		const claimed = await findNews(
			{
				status: newStatuses.VideoPending,
				caption: { $exists: true, $ne: '' },
				updatedAt: { $gte: now },
			},
			{ updatedAt: -1 },
		);

		// await Promise.all(
		// 	claimed.map(async (doc) => {
		for (const doc of claimed) {
			const prop = doc.properties;

			const imageUrl = prop.images?.length ? (prop.images[0]?.url ?? undefined) : undefined;

			const id = String(doc._id);

			try {
				const videoUrl = await createReelVideo(id, doc.caption!, imageUrl);
				await updateVideoOfNew(doc._id, videoUrl);
			} catch (err) {
				logger.error(err, doc._id.toString());
				await updateNewsStatus({ _id: doc._id }, newStatuses.Failed);
			}
		}
		// 	}),
		// );

		logger.info('Videos creation completed!');
	} catch (err) {
		logger.error(err, 'Unable to handle videos creation');
	}
};

export default createVideos;
