import type { SingleNew } from '../news';

type newStatus = 'new' | 'summarized' | 'video_pending' | 'published' | 'failed';

export type AlpacaNews = {
	properties: Omit<SingleNew, 'created_at' | 'updated_at'> & { created_at: Date; updated_at: Date };
	status: newStatus;
	createdAt: Date;
};
