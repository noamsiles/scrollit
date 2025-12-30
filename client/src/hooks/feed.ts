import { useEffect, useState } from 'react';
import { getFeed } from '../api/reels';
import type { Reel } from '../types/reel';

export const useFeed = (limit = 10) => {
	const [items, setItems] = useState<Reel[]>([]);
	const [activeIndex, setActiveIndex] = useState(0);
	const [nextCursor, setNextCursor] = useState<string | undefined>(undefined);
	const [loadingMore, setLoadingMore] = useState(false);

	// initial load
	useEffect(() => {
		(async () => {
			const data = await getFeed({ limit });
			setItems(data.items);
			setNextCursor(data.nextCursor);
		})().catch(console.error);
	}, [limit]);

	// load more when near the end
	useEffect(() => {
		if (loadingMore) return;
		if (!nextCursor) return;
		if (activeIndex < items.length - 3) return;

		setLoadingMore(true);
		(async () => {
			const data = await getFeed({ limit, cursor: nextCursor ?? undefined });
			setItems((prev) => [...prev, ...data.items]);
			setNextCursor(data.nextCursor);
		})()
			.catch(console.error)
			.finally(() => setLoadingMore(false));
	}, [activeIndex, items.length, nextCursor, loadingMore, limit]);

	return { items, activeIndex, setActiveIndex, nextCursor, loadingMore, setItems };
};
