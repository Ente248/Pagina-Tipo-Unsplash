import { Router } from 'express';
import { z } from 'zod';
import { createPhotoSchema, updatePhotoSchema } from './photo.model.ts';
import type { PhotoRepository } from './photo.repository.ts';

const IdParam = z.coerce.number().int().positive();

export function createPhotoRouter(photos: PhotoRepository): Router {
    const router = Router();

    router.get('/', async (req, res) => {
        const limitParam = Number(req.query.limit ?? 50);
        const limit = Number.isFinite(limitParam) && limitParam > 0 ? Math.min(limitParam, 100) : 50;
        res.json(await photos.list(limit));
    });

    router.get('/:id', async (req, res) => {
        const id = IdParam.parse(req.params.id);
        const photo = await photos.findById(id);
        if (!photo) {
            res.status(404).json({ error: 'Obra no encontrada' });
            return;
        }
        res.json(photo);
    });

    router.post('/', async (req, res) => {
        const input = createPhotoSchema.parse(req.body);
        const created = await photos.create(input);
        res.status(201).json(created);
    });

    router.put('/:id', async (req, res) => {
        const id = IdParam.parse(req.params.id);
        const input = updatePhotoSchema.parse(req.body);
        const updated = await photos.update(id, input);
        if (!updated) {
            res.status(404).json({ error: 'Obra no encontrada' });
            return;
        }
        res.json(updated);
    });

    router.delete('/:id', async (req, res) => {
        const id = IdParam.parse(req.params.id);
        const removed = await photos.remove(id);
        res.status(removed ? 204 : 404).end();
    });

    return router;
}