import type { Pool } from '../shared/db.ts';
import type { Photo, PhotoOrientation } from './photo.model.ts';

interface PhotoRow {
    id: number;
    author_id: number;
    category_id: number;
    titulo: string;
    descripcion: string;
    image_url: string;
    orientacion: PhotoOrientation;
    ancho: number;
    alto: number;
    descargas: number;
    creado_en: Date | string;
}

function mapPhoto(row: PhotoRow): Photo {
    return {
        id: row.id,
        authorId: row.author_id,
        categoryId: row.category_id,
        titulo: row.titulo,
        descripcion: row.descripcion,
        imageUrl: row.image_url,
        orientacion: row.orientacion,
        ancho: row.ancho,
        alto: row.alto,
        descargas: row.descargas,
        creadoEn: row.creado_en instanceof Date ? row.creado_en.toISOString() : String(row.creado_en),
    };
}

export function createPhotoRepository(pool: Pool) {
    return {
        async list(limit = 50): Promise<Photo[]> {
            const { rows } = await pool.query<PhotoRow>(
                `SELECT id, author_id, category_id, titulo, descripcion, image_url, orientacion, ancho, alto, descargas, creado_en
         FROM photos
         ORDER BY id DESC
         LIMIT $1`,
                [limit],
            );
            return rows.map(mapPhoto);
        },
    };
}