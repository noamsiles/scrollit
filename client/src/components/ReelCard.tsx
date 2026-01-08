import { useRef } from 'react';
import '../styles/reel.css';
import { useActiveReel } from '../hooks/active-reel';
import { useVideoPlayback } from '../hooks/video-playback';
import type { ReelCardParams } from '../types/reel';
import ShareButton from './ShareButton';

const ReelCard = ({ reel, active, muted, onBecameActive }: ReelCardParams) => {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const videoRef = useRef<HTMLVideoElement | null>(null);

	useActiveReel(containerRef, onBecameActive, 0.7);

	const { pausedByUser, progress, togglePlay } = useVideoPlayback(videoRef, {
		active,
		muted,
	});

	return (
		<div ref={containerRef} className="reel">
			<video
				ref={videoRef}
				className="reelVideo"
				src={reel.playbackUrl}
				poster={reel.posterUrl ?? undefined}
				muted={muted}
				loop
				playsInline
				preload="metadata"
				onClick={togglePlay}
			/>

			<div className="reelGradientTop" />
			<div className="reelGradientBottom" />

			<div className="reelProgress">
				<div className="reelProgressBar" style={{ transform: `scaleX(${progress})` }} />
			</div>

			<div className="actionRail">
				<ShareButton reelId={reel.id} title={reel.headline} text={reel.caption} />
			</div>

			<div className="reelMeta">
				<div className="headline">{reel.headline}</div>
				<div className="tags">{reel.tickers?.map((t) => `#${t}`).join(' ')}</div>
				<div className="hint">{pausedByUser ? 'Paused' : active ? 'Playing' : ''}</div>
			</div>
		</div>
	);
};

export default ReelCard;
