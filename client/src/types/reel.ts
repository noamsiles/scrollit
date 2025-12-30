export type Reel = {
	id: string;
	headline: string;
	tickers: string[];
	playbackUrl: string;
	posterUrl?: string | null;
	publishedAt?: string;
};

export type FeedResponse = {
	items: Reel[];
	nextCursor?: string | undefined;
};

export type ReelCardParams = {
	reel: Reel;
	active: boolean;
	muted: boolean;
	onBecameActive: () => void;
};
