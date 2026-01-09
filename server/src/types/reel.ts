import type z from 'zod';
import type { getReelsQuery } from '../schemas/reel.js';

export type GetReelsQuery = z.infer<typeof getReelsQuery>;
