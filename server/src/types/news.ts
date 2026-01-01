export type AlpacaNewsParams = {
	symbols?: string; // e.g. "AAPL,TSLA"
	limit?: number; // e.g. 10
	sort?: 'ASC' | 'DESC';
};

export type SingleNew = {
	author: string;
	content: string;
	created_at: string; // Date
	headline: string;
	id: number;
	images: { size: string; url: string }[];
	source: string; // Web site Name
	summary: string;
	symbols: string[];
	updated_at: string; // Date
	url: string; // Web site url
};

export type NewsRes = {
	news: SingleNew[];
	next_page_token: string;
};
