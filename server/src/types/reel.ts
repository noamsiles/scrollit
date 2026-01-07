import type z from 'zod';
import type { getReelsQuery } from '../schemas/reel';

export type GetReelsQuery = z.infer<typeof getReelsQuery>;
