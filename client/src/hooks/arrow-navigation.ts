import { type RefObject, useEffect } from 'react';

export const useArrowNavigation = (
	feedRef: RefObject<HTMLDivElement | null>,
	activeIndex: number,
	itemCount: number,
) => {
	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => {
			if (!itemCount) return;
			if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;

			e.preventDefault();
			const dir = e.key === 'ArrowDown' ? 1 : -1;
			const nextIndex = Math.max(0, Math.min(itemCount - 1, activeIndex + dir));

			feedRef.current?.scrollTo({
				top: nextIndex * window.innerHeight,
				behavior: 'smooth',
			});
		};

		window.addEventListener('keydown', onKeyDown, { passive: false });
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [activeIndex, itemCount, feedRef]);
};
