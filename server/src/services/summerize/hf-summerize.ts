import getHFClient from '../../api/hf.js';
import config from '../../config/index.js';
import type { News } from '../../types/collections/news.js';
import sleep from '../../utils/sleep.js';
import { keepMaxTwoSentences, normalize, trimText } from '../../utils/trim-text.js';

// const removeAdviceLanguage = (text: string) => {
// 	let out = normalize(text);

// 	const banned = [
// 		/not financial advice\.?/gi,
// 		/this is not financial advice\.?/gi,
// 		/\b(should|must)\b\s+(buy|sell|hold)\b/gi,
// 		/\b(price target|target price)\b/gi,
// 	];

// 	for (const re of banned) out = out.replace(re, ' ');
// 	return normalize(out);
// }

/**
 * Builds the summarizer input from the Alpaca News API payload only.
 *
 * There is intentionally no article-scraping path here. `content` is populated
 * only when the news request asks Alpaca for it (ALPACA_INCLUDE_CONTENT);
 * otherwise this falls back to `summary`, and finally to the headline alone.
 */
const buildInputText = (newItem: News['properties']) => {
	const mainText = newItem.content?.trim() || newItem.summary?.trim() || '';

	const headerLines = [
		newItem.headline ? `Headline: ${newItem.headline}` : '',
		newItem.symbols?.length ? `Symbols: ${newItem.symbols.join(', ')}` : '',
		newItem.source ? `Source: ${newItem.source}` : '',
	]
		.filter(Boolean)
		.join('\n');

	const mainSnippet = trimText(mainText, 4000);

	const combined = [headerLines, '', mainSnippet].filter(Boolean).join('\n');

	return trimText(combined, 4000);
};

export const hfSummarize = async (newItem: News['properties']) => {
	const client = getHFClient();

	const inputText = buildInputText(newItem);

	const inputs = inputText.trim() ? inputText : `Headline: ${newItem.headline}`;

	const maxAttempts = 5;
	for (let attempt = 1; attempt <= maxAttempts; attempt++) {
		try {
			const result = await client.summarization({
				model: config.hfModel,
				inputs: inputs,
			});

			const raw = result?.summary_text ?? '';
			const cleaned = normalize(raw);

			return keepMaxTwoSentences(cleaned);
		} catch (err) {
			const catchedErr = err as Error;
			const msg = catchedErr.message;

			const errLogs = ['loading', '503', '429', 'Rate limit', 'timeout', 'Too Many Requests'];
			const errExists = errLogs.some((element) => msg.includes(element));

			if (!errExists || attempt === maxAttempts) {
				throw new Error(`Unable to summerize using HF: ${err}`);
			}

			await sleep(800 * attempt);
		}
	}
};

export default hfSummarize;
