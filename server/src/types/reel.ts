import type z from 'zod';
import type { createReelBody } from '../schemas/reel';

export type CreateReel = z.infer<typeof createReelBody>;
