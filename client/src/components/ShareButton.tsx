import { shareReel } from '../utils/share';

const ShareButton = ({ title, text }: { title: string; text?: string }) => {
	return (
		<button
			type="button"
			className="actionBtn"
			onClick={(e) => {
				e.stopPropagation();
				shareReel({ title, text, url: window.location.href });
			}}
			aria-label="Share"
		>
			🔗<span className="actionLabel">Share</span>
		</button>
	);
};

export default ShareButton;
