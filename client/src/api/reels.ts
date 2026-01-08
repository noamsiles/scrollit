import config from '../config';
import type { FeedResponse, Reel } from '../types/reel';
import { http } from '.';

export const getFeed = async (params?: { limit?: number; cursor?: string }) => {
	const res = await http.get<FeedResponse>(`${config.apiBase}/api/reels/`, {
		params: {
			limit: params?.limit ?? 10,
			cursor: params?.cursor,
		},
	});
	return res.data;
};

export const getReelById = async (id: string) => {
	const res = await http.get<Reel>(`${config.apiBase}/api/reels/${id}`);
	return res.data;
};
