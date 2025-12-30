import type { FeedResponse } from '../types/reel';
import { http } from '.';

export const getFeed = async (params?: { limit?: number; cursor?: string }) => {
	const res = await http.get<FeedResponse>('/api/reels/', {
		params: {
			limit: params?.limit ?? 10,
			cursor: params?.cursor,
		},
	});
	return res.data;
};
