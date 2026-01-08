import { shareReel } from '../utils/share';

const ShareButton = ({ reelId, title, text }: { reelId: string; title: string; text?: string }) => {
	return (
		<button
			type="button"
			className="actionBtn"
			onClick={(e) => {
				e.stopPropagation();

				const url = `${window.location.origin}/reel/${reelId}`;
				shareReel({ title, text, url });
			}}
			aria-label="Share"
		>
			🔗<span className="actionLabel">Share</span>
		</button>
	);
};

export default ShareButton;
