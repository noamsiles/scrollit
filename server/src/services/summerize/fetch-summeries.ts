import type { News } from '../../types/collections/news.js';
import { trimText } from '../../utils/trim-text.js';
import fetchArticleText from './fetch-article-data.js';
import hfSummarize from './hf-summerize.js';

export const summarizeNewsItem = async (newItem: News['properties']) => {
	try {
		let articleText: string | undefined;

		if (newItem.url) {
			const extracted = await fetchArticleText(newItem.url);
			if (extracted?.content) {
				articleText = trimText(extracted.content, 9000);
			}
		}

		const caption = await hfSummarize(newItem, articleText);

		if (!caption || caption.trim().length < 10) {
			const fallback = (newItem.summary || newItem.content || newItem.headline || '').trim();
			return trimText(fallback, 500);
		}

		return caption.trim();
	} catch (err) {
		throw new Error(`Unable to handle single new: ${err}`);
	}
};

export default summarizeNewsItem;
