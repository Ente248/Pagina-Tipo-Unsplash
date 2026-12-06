import { Router } from 'express';
import type { createPhotoRepository } from './photo.repository.ts';

export function createPhotoRouter(repository: ReturnType<typeof createPhotoRepository>) {
    const router = Router();

    router.get('/', async (req, res, next) => {
        try {
            const limitParam = Number(req.query.limit ?? 50);
            const limit = Number.isFinite(limitParam) && limitParam > 0 ? Math.min(limitParam, 100) : 50;
            const items = await repository.list(limit);
            res.json({ items });
        } catch (error) {
            next(error);
        }
    });

    return router;
}