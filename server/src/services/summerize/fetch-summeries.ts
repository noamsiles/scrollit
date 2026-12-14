import type { News } from '../../types/collections/news.js';
import logger from '../../utils/logger.js';
import { trimText } from '../../utils/trim-text.js';
import hfSummarize from './hf-summerize.js';

const CAPTION_MAX_CHARS = 500;
/** Shorter than this and the "summary" is not worth showing. */
const MIN_USEFUL_CAPTION = 10;

/** The best text Alpaca itself returned, richest field first. */
const alpacaText = (newItem: News['properties']) =>
	(newItem.summary || newItem.content || newItem.headline || '').trim();

/**
 * Summarizes a single news item using only the fields the Alpaca News API
 * itself returned (headline / summary / content).
 *
 * Removed: this used to download and parse the publisher's article page to get
 * the full body. Richer source text should instead be requested through
 * Alpaca's own `include_content` parameter (see ALPACA_INCLUDE_CONTENT).
 * See README, "Content sources and licensing".
 */
export const summarizeNewsItem = async (newItem: News['properties']) => {
	const fallback = trimText(alpacaText(newItem), CAPTION_MAX_CHARS);

	let caption = '';
	try {
		caption = (await hfSummarize(newItem))?.trim() ?? '';
	} catch (err) {
		// A summarizer outage must not kill the news item. Hugging Face bills
		// Inference Providers per call, so an account without credits fails every
		// request, and this used to mark EVERY item 'failed'. Nothing retries a
		// failed item: handleSummeries only claims status 'new'. Alpaca's own
		// headline is already a usable caption, so prefer degraded output over
		// losing the item.
		logger.warn({ err }, 'Summarization failed, falling back to the Alpaca text');
	}

	if (caption.length >= MIN_USEFUL_CAPTION) return caption;

	if (!fallback) {
		throw new Error('Unable to handle single new: no summary and no Alpaca text to fall back on');
	}

	return fallback;
};

export default summarizeNewsItem;
