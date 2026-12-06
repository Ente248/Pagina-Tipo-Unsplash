import { z } from 'zod';

export interface Favorite {
    sessionKey: string;
    photoId: number;
    guardadoEn: string;
}

export const toggleFavoriteSchema = z.object({
    sessionKey: z.string().trim().min(8).max(120),
    photoId: z.number().int().positive(),
});

export type ToggleFavoriteInput = z.infer<typeof toggleFavoriteSchema>;