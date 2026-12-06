import { Router } from 'express';
import type { createFavoriteRepository } from './favorite.repository.ts';

export function createFavoriteRouter(repository: ReturnType<typeof createFavoriteRepository>) {
    const router = Router();

    router.get('/', async (req, res, next) => {
        try {
            const sessionKey = String(req.query.sessionKey ?? 'sesion-demo-caleidoscopio');
            const items = await repository.listBySession(sessionKey);
            res.json({ items });
        } catch (error) {
            next(error);
        }
    });

    return router;
}