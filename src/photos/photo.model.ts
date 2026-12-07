import { z } from 'zod';

export const photoOrientationSchema = z.enum(['horizontal', 'vertical', 'cuadrada']);

export type PhotoOrientation = z.infer<typeof photoOrientationSchema>;

export interface Photo {
    id: number;
    authorId: number;
    categoryId: number;
    titulo: string;
    descripcion: string;
    imageUrl: string;
    orientacion: PhotoOrientation;
    ancho: number;
    alto: number;
    descargas: number;
    creadoEn: string;
}

export const createPhotoSchema = z.object({
    authorId: z.number().int().positive(),
    categoryId: z.number().int().positive(),
    titulo: z.string().trim().min(1).max(160),
    descripcion: z.string().trim().max(1000).optional().default(''),
    imageUrl: z.string().trim().url(),
    orientacion: photoOrientationSchema,
    ancho: z.number().int().positive(),
    alto: z.number().int().positive(),
});

export type CreatePhotoInput = z.infer<typeof createPhotoSchema>;

export const updatePhotoSchema = createPhotoSchema.partial();

export type UpdatePhotoInput = z.infer<typeof updatePhotoSchema>;