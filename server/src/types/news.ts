export type AlpacaNewsParams = {
	symbols?: string; // e.g. "AAPL,TSLA"
	limit?: number;
	sort?: 'ASC' | 'DESC';
	/**
	 * Ask Alpaca to include the article body in the response. This is the
	 * supported replacement for downloading the publisher's page ourselves.
	 */
	include_content?: boolean;
	/** Drop articles that came back with no body at all. */
	exclude_contentless?: boolean;
};

export type SingleNew = {
	author: string;
	content?: string;
	created_at: string; // Date
	headline: string;
	id: number;
	images: { size: string; url: string }[];
	source?: string; // Web site Name
	summary?: string;
	symbols: string[];
	updated_at: string; // Date
	url?: string; // Web site url
};

export type NewsRes = {
	news: SingleNew[];
	next_page_token: string;
};
