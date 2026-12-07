import type { Pool } from '../shared/db.ts';
import type { Favorite } from './favorite.model.ts';

interface FavoriteRow {
    session_key: string;
    photo_id: number;
    guardado_en: Date | string;
}

function mapFavorite(row: FavoriteRow): Favorite {
    return {
        sessionKey: row.session_key,
        photoId: row.photo_id,
        guardadoEn: row.guardado_en instanceof Date ? row.guardado_en.toISOString() : String(row.guardado_en),
    };
}

export function createFavoriteRepository(pool: Pool) {
    return {
        async listBySession(sessionKey: string): Promise<Favorite[]> {
            const { rows } = await pool.query<FavoriteRow>(
                `SELECT session_key, photo_id, guardado_en
         FROM favorites
         WHERE session_key = $1
         ORDER BY guardado_en DESC`,
                [sessionKey],
            );
            return rows.map(mapFavorite);
        },
    };
}