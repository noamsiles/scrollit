import { useEffect, useRef, useState } from 'react';
import { getReelById } from '../api/reels';
import type { Reel } from '../types/reel';

export const useScrollToReel = (initialReelId: string | undefined, items: { id: string }[]) => {
	const didScrollRef = useRef(false);

	useEffect(() => {
		if (didScrollRef.current) return;
		if (!initialReelId) return;
		if (!items.length) return;

		const el = document.getElementById(`reel-${initialReelId}`);
		if (!el) return;

		didScrollRef.current = true;
		el.scrollIntoView({ behavior: 'auto', block: 'center' });
	}, [initialReelId, items]);
};

export const useReelById = (id: string | undefined) => {
	const [reel, setReel] = useState<Reel | null>(null);
	const [loading, setLoading] = useState(true);
	const [notFound, setNotFound] = useState(false);

	useEffect(() => {
		let cancelled = false;

		const run = async () => {
			setLoading(true);
			setNotFound(false);
			setReel(null);

			if (!id) {
				setLoading(false);
				setNotFound(true);
				return;
			}

			try {
				const res = await getReelById(id);
				if (!cancelled) setReel(res);
			} catch (err) {
				const catchedErr = err as Error;
				if (!cancelled) setNotFound(catchedErr.message.includes('not found'));
			} finally {
				if (!cancelled) setLoading(false);
			}
		};

		run();
		return () => {
			cancelled = true;
		};
	}, [id]);

	return { reel, loading, notFound };
};
