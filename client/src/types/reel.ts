export type Reel = {
	id: string;
	headline: string;
	tickers: string[];
	playbackUrl: string;
	posterUrl?: string;
	publishedAt?: string;
	caption?: string;
	/** Publisher of the original article, for attribution. */
	source?: string;
	/** Link back to the original article. */
	sourceUrl?: string;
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

export type ReelsViewerProps = {
	items: Reel[];
	activeIndex: number;
	setActiveIndex: (i: number) => void;
	initialReelId?: string;
	emptyState?: React.ReactNode;
};
