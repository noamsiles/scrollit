import { type RefObject, useEffect } from 'react';

export const useActiveReel = (
	containerRef: RefObject<Element | null>,
	onBecameActive: () => void,
	threshold = 0.7,
) => {
	useEffect(() => {
		const el = containerRef.current;
		if (!el) return;

		const obs = new IntersectionObserver(
			(entries) => {
				const e = entries[0];
				if (e.isIntersecting && e.intersectionRatio >= threshold) {
					onBecameActive();
				}
			},
			{ threshold: [threshold] },
		);

		obs.observe(el);
		return () => obs.disconnect();
	}, [containerRef, onBecameActive, threshold]);
};
