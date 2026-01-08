import { useNavigate, useParams } from 'react-router-dom';
import { useReelById } from '../hooks/reel-by-id';
import ReelsViewer from './ReelsViewer';

const ReelPage = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const { reel, loading, notFound } = useReelById(id);

	if (loading) return <ReelsViewer items={[]} activeIndex={0} setActiveIndex={() => {}} />;

	if (notFound || !reel) {
		return (
			<div className="feedRoot">
				<div style={{ padding: 16, color: 'white' }}>
					<div style={{ marginBottom: 12 }}>Reel not found.</div>
					<button type="button" className="pill" onClick={() => navigate('/', { replace: true })}>
						Back to feed
					</button>
				</div>
			</div>
		);
	}

	return (
		<ReelsViewer items={[reel]} activeIndex={0} setActiveIndex={() => {}} initialReelId={reel.id} />
	);
};

export default ReelPage;
