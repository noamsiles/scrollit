import { Readability } from '@mozilla/readability';
import { JSDOM } from 'jsdom';
import { alpacaSourceSiteReq } from '../../api/alpaca.js';
import { normalize } from '../../utils/trim-text.js';

const fetchArticleText = async (url: string) => {
	try {
		// Basic sanity check
		if (!url || !/^https?:\/\//i.test(url)) return null;

		// Download HTML
		const res = await alpacaSourceSiteReq.get(url);

		const html = res.data;
		if (!html || html.length < 500) return null;

		// Parse DOM
		const dom = new JSDOM(html, { url });

		// Extract readable article
		const reader = new Readability(dom.window.document);
		const article = reader.parse();

		if (!article?.textContent) return null;

		const text = normalize(article.textContent);

		// Basic guard: too short = useless
		if (text.length < 400) return null;

		return {
			title: article.title?.trim() || null,
			byline: article.byline?.trim() || null,
			content: text,
		};
	} catch (err) {
		throw new Error(`Failed to fetch data from article: ${err}`);
	}
};

export default fetchArticleText;
