import { useFeed } from '../hooks/feed';
import ReelsViewer from './ReelsViewer';

const FeedPage = ({ initialReelId }: { initialReelId?: string }) => {
	const { items, activeIndex, setActiveIndex } = useFeed(10);

	return (
		<ReelsViewer
			items={items}
			activeIndex={activeIndex}
			setActiveIndex={setActiveIndex}
			initialReelId={initialReelId}
		/>
	);
};

export default FeedPage;
