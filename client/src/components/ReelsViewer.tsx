import { useCallback, useRef, useState } from 'react';
import type { Reel, ReelsViewerProps } from '../types/reel';
import '../styles/feed.css';
import { useArrowNavigation } from '../hooks/arrow-navigation';
import { usePrefetchReels } from '../hooks/prefetch-reels';
import { useScrollToReel } from '../hooks/reel-by-id';
import ReelCard from './ReelCard';

const ReelsViewer = ({
	items,
	activeIndex,
	setActiveIndex,
	initialReelId,
	emptyState,
}: ReelsViewerProps) => {
	const [muted, setMuted] = useState(true);
	const feedRef = useRef<HTMLDivElement | null>(null);

	useScrollToReel(initialReelId, items);
	usePrefetchReels(items, activeIndex);
	useArrowNavigation(feedRef, activeIndex, items.length);

	const toggleMute = useCallback(() => setMuted((m) => !m), []);

	return (
		<div className="feedRoot">
			<div ref={feedRef} className="feedScroll">
				{items.length === 0
					? (emptyState ?? (
							<div className="feedLoading">
								<div className="skeletonVideo" />
								<div className="skeletonOverlay">
									<div className="skeletonLine w60" />
									<div className="skeletonLine w40" />
								</div>
							</div>
						))
					: items.map((reel: Reel, i: number) => (
							<div key={reel.id} id={`reel-${reel.id}`}>
								<ReelCard
									reel={reel}
									active={i === activeIndex}
									muted={muted}
									onBecameActive={() => setActiveIndex(i)}
								/>
							</div>
						))}
			</div>

			<div className="topBar">
				<div className="brand">MarketReels</div>
				<button type="button" className="pill" onClick={toggleMute} aria-label="Toggle mute">
					{muted ? '🔇 Muted' : '🔊 Sound'}
				</button>
			</div>

			{items.length > 0 && (
				<div className="bottomHint">
					<span>Scroll</span>
					<span className="dot" />
					<span>Tap to pause</span>
				</div>
			)}
		</div>
	);
};

export default ReelsViewer;
