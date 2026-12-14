import type { SingleNew } from '../news.js';

export enum newStatuses {
	New = 'new',
	Summarizing = 'summarizing',
	Summarized = 'summarized',
	Rendering = 'rendering',
	Published = 'published',
	Failed = 'failed',
	/** Legacy shared lock. No longer written; the reaper migrates old items. */
	VideoPending = 'video_pending',
}

export type newStatus = `${newStatuses}`;

export type News = {
	properties: Omit<SingleNew, 'created_at' | 'updated_at'> & { created_at: Date; updated_at: Date };
	caption?: string;
	videoUrl?: string;
	status: newStatus;
	/** Set while an item is `summarizing` or `rendering`; the reaper frees it after this time. */
	leasedUntil?: Date;
	/** Claims of the current stage, so an item that keeps crashing the process ends up `failed`. */
	attempts?: number;
	updatedAt?: Date;
	createdAt?: Date;
};
