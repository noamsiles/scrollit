import { Navigate, Route, Routes } from 'react-router-dom';
import FeedPage from './FeedPage';
import ReelPage from './ReelPage';

const App = () => {
	return (
		<Routes>
			<Route path="/" element={<FeedPage />} />
			<Route path="/reel/:id" element={<ReelPage />} />
			<Route path="*" element={<Navigate to="/" replace />} />
		</Routes>
	);
};

export default App;
