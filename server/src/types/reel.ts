import type z from 'zod';
import type { createReelBody, getReelsQuery } from '../schemas/reel';

export type CreateReel = z.infer<typeof createReelBody>;

export type GetReelsReq = z.infer<typeof getReelsQuery>;

export type GetReelsQuery = z.infer<typeof getReelsQuery>;
