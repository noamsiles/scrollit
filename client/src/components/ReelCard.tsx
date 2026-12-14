import { useRef } from 'react';
import '../styles/reel.css';
import { useActiveReel } from '../hooks/active-reel';
import { useVideoPlayback } from '../hooks/video-playback';
import type { ReelCardParams } from '../types/reel';
import ShareButton from './ShareButton';

/** Only http(s) links are rendered as links; anything else is not trusted. */
const parseSourceUrl = (url?: string) => {
	if (!url) return undefined;
	try {
		const u = new URL(url);
		if (u.protocol !== 'http:' && u.protocol !== 'https:') return undefined;
		return { href: u.href, host: u.hostname.replace(/^www\./, '') };
	} catch {
		return undefined;
	}
};

const ReelCard = ({ reel, active, muted, onBecameActive }: ReelCardParams) => {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const videoRef = useRef<HTMLVideoElement | null>(null);

	useActiveReel(containerRef, onBecameActive, 0.7);

	const { pausedByUser, progress, togglePlay } = useVideoPlayback(videoRef, {
		active,
		muted,
	});

	// The link text is the host it points to; the publisher name is the fallback
	// when there is no usable link.
	const sourceLink = parseSourceUrl(reel.sourceUrl);
	const sourceLabel = sourceLink?.host ?? reel.source;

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
				{sourceLabel ? (
					<div className="source">
						{/* Hebrew label, isolated so the line stays anchored with the rest */}
						<span dir="rtl">
							מקור:{' '}
							{sourceLink ? (
								<a href={sourceLink.href} target="_blank" rel="noopener noreferrer">
									<bdi>{sourceLabel}</bdi>
								</a>
							) : (
								<bdi>{sourceLabel}</bdi>
							)}
						</span>
					</div>
				) : null}
				<div className="hint">{pausedByUser ? 'Paused' : active ? 'Playing' : ''}</div>
			</div>
		</div>
	);
};

export default ReelCard;
