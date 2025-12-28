import type { CreateReel } from '../reel';

export type Reel = Omit<CreateReel, 'publishedAt'> & { publishedAt?: Date };
