import type { SingleNew } from '../news.js';

export enum newStatuses {
	New = 'new',
	Published = 'published',
	Summarized = 'summarized',
	VideoPending = 'video_pending',
	Failed = 'failed',
}

export type newStatus = `${newStatuses}`;

export type News = {
	properties: Omit<SingleNew, 'created_at' | 'updated_at'> & { created_at: Date; updated_at: Date };
	caption?: string;
	videoUrl?: string;
	status: newStatus;
	updatedAt?: Date;
	createdAt?: Date;
};
