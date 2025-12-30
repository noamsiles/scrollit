import { useEffect } from 'react';
import type { Reel } from '../types/reel';

export const usePrefetchReels = (items: Reel[], activeIndex: number) => {
	useEffect(() => {
		const next = [items[activeIndex + 1], items[activeIndex + 2]].filter(Boolean);

		next.forEach((r) => {
			if (r.posterUrl) {
				const img = new Image();
				img.src = r.posterUrl;
			}

			const link = document.createElement('link');
			link.rel = 'preload';
			link.as = 'video';
			link.href = r.playbackUrl;

			document.head.appendChild(link);
			setTimeout(() => {
				try {
					document.head.removeChild(link);
				} catch {}
			}, 2500);
		});
	}, [activeIndex, items]);
};
