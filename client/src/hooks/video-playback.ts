import { type RefObject, useEffect, useState } from 'react';

export const useVideoPlayback = (
	videoRef: RefObject<HTMLVideoElement | null>,
	opts: { active: boolean; muted: boolean },
) => {
	const [pausedByUser, setPausedByUser] = useState(false);
	const [progress, setProgress] = useState(0);

	// play/pause depending on active
	useEffect(() => {
		const v = videoRef.current;
		if (!v) return;

		if (!opts.active) {
			v.pause();
			setProgress(0);
			return;
		}

		if (pausedByUser) return;

		v.play().catch(() => {});
	}, [opts.active, pausedByUser, videoRef]);

	// sync muted
	useEffect(() => {
		const v = videoRef.current;
		if (!v) return;
		v.muted = opts.muted;
	}, [opts.muted, videoRef]);

	// progress bar
	useEffect(() => {
		const v = videoRef.current;
		if (!v) return;

		const onTime = () => {
			if (!v.duration || !Number.isFinite(v.duration)) return;
			setProgress(v.currentTime / v.duration);
		};

		v.addEventListener('timeupdate', onTime);
		return () => v.removeEventListener('timeupdate', onTime);
	}, [videoRef]);

	const togglePlay = () => {
		const v = videoRef.current;
		if (!v) return;

		if (v.paused) {
			setPausedByUser(false);
			v.play().catch(() => {});
		} else {
			setPausedByUser(true);
			v.pause();
		}
	};

	return { pausedByUser, progress, togglePlay };
};
