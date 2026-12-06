import type { Pool } from '../shared/db.ts';
import type { CreatePhotoInput, Photo, PhotoOrientation, UpdatePhotoInput } from './photo.model.ts';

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
         ORDER BY id ASC
         LIMIT $1`,
                [limit],
            );
            return rows.map(mapPhoto);
        },

        async findById(id: number): Promise<Photo | null> {
            const { rows } = await pool.query<PhotoRow>(
                `SELECT id, author_id, category_id, titulo, descripcion, image_url, orientacion, ancho, alto, descargas, creado_en
         FROM photos
         WHERE id = $1`,
                [id],
            );
            return rows[0] ? mapPhoto(rows[0]) : null;
        },

        async create(input: CreatePhotoInput): Promise<Photo> {
            const { rows } = await pool.query<PhotoRow>(
                `INSERT INTO photos (author_id, category_id, titulo, descripcion, image_url, orientacion, ancho, alto)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING id, author_id, category_id, titulo, descripcion, image_url, orientacion, ancho, alto, descargas, creado_en`,
                [
                    input.authorId,
                    input.categoryId,
                    input.titulo,
                    input.descripcion ?? '',
                    input.imageUrl,
                    input.orientacion,
                    input.ancho,
                    input.alto,
                ],
            );
            return mapPhoto(rows[0]);
        },

        async update(id: number, input: UpdatePhotoInput): Promise<Photo | null> {
            const current = await this.findById(id);
            if (!current) {
                return null;
            }

            const nextAuthorId = input.authorId ?? current.authorId;
            const nextCategoryId = input.categoryId ?? current.categoryId;
            const nextTitulo = input.titulo ?? current.titulo;
            const nextDescripcion = input.descripcion ?? current.descripcion;
            const nextImageUrl = input.imageUrl ?? current.imageUrl;
            const nextOrientacion = input.orientacion ?? current.orientacion;
            const nextAncho = input.ancho ?? current.ancho;
            const nextAlto = input.alto ?? current.alto;

            const { rows } = await pool.query<PhotoRow>(
                `UPDATE photos
         SET author_id = $1,
             category_id = $2,
             titulo = $3,
             descripcion = $4,
             image_url = $5,
             orientacion = $6,
             ancho = $7,
             alto = $8
         WHERE id = $9
         RETURNING id, author_id, category_id, titulo, descripcion, image_url, orientacion, ancho, alto, descargas, creado_en`,
                [
                    nextAuthorId,
                    nextCategoryId,
                    nextTitulo,
                    nextDescripcion,
                    nextImageUrl,
                    nextOrientacion,
                    nextAncho,
                    nextAlto,
                    id,
                ],
            );
            return rows[0] ? mapPhoto(rows[0]) : null;
        },

        async remove(id: number): Promise<boolean> {
            const { rowCount } = await pool.query('DELETE FROM photos WHERE id = $1', [id]);
            return (rowCount ?? 0) > 0;
        },
    };
}

export type PhotoRepository = ReturnType<typeof createPhotoRepository>;