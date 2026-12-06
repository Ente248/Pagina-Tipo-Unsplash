import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app/create-app.ts';
import { createPool } from '../../src/shared/db.ts';

try {
    process.loadEnvFile('.env');
} catch {
    // En CI no hay .env.
}

const pool = createPool(process.env.TEST_DATABASE_URL!);
const app = createApp({ pool });

let authorId = 1;
let categoryId = 1;

beforeEach(async () => {
    await pool.query('TRUNCATE favorites, photo_tags, photos, tags, categories, authors RESTART IDENTITY CASCADE');
    const authorRes = await pool.query<{ id: number }>(
        `INSERT INTO authors (nombre, usuario, avatar_url)
     VALUES ('Elena Fotógrafa', 'elena_foto', 'https://images.example.com/avatar.jpg')
     RETURNING id`,
    );
    const categoryRes = await pool.query<{ id: number }>(
        `INSERT INTO categories (nombre, slug)
     VALUES ('Naturaleza', 'naturaleza')
     RETURNING id`,
    );
    authorId = authorRes.rows[0].id;
    categoryId = categoryRes.rows[0].id;
});

afterAll(async () => {
    await pool.end();
});

describe('API /api/photos', () => {
    it('crea una obra y la devuelve en la lista', async () => {
        const payload = {
            authorId,
            categoryId,
            titulo: 'Bosque en neblina',
            descripcion: 'Amanecer entre pinos',
            imageUrl: 'https://images.example.com/bosque.jpg',
            orientacion: 'horizontal',
            ancho: 1920,
            alto: 1080,
        };

        const created = await request(app).post('/api/photos').send(payload);
        expect(created.status).toBe(201);
        expect(created.body).toMatchObject({
            id: 1,
            authorId,
            categoryId,
            titulo: 'Bosque en neblina',
            orientacion: 'horizontal',
            ancho: 1920,
            alto: 1080,
        });

        const list = await request(app).get('/api/photos');
        expect(list.status).toBe(200);
        expect(list.body).toHaveLength(1);
    });

    it('rechaza datos inválidos con 400', async () => {
        const res = await request(app).post('/api/photos').send({
            authorId,
            categoryId,
            titulo: '',
            imageUrl: 'no-es-url',
            orientacion: 'diagonal',
            ancho: -10,
            alto: 0,
        });
        expect(res.status).toBe(400);
        expect(res.body.error).toBe('Datos no válidos');
    });

    it('edita una obra existente y responde 404 si no existe', async () => {
        const created = await request(app).post('/api/photos').send({
            authorId,
            categoryId,
            titulo: 'Título inicial',
            imageUrl: 'https://images.example.com/inicial.jpg',
            orientacion: 'cuadrada',
            ancho: 1200,
            alto: 1200,
        });

        const updated = await request(app)
            .put(`/api/photos/${created.body.id}`)
            .send({ titulo: 'Título actualizado', orientacion: 'vertical', ancho: 1080, alto: 1350 });
        expect(updated.status).toBe(200);
        expect(updated.body.titulo).toBe('Título actualizado');
        expect(updated.body.orientacion).toBe('vertical');

        const missing = await request(app).get('/api/photos/999999');
        expect(missing.status).toBe(404);
    });

    it('elimina una obra y luego responde 404', async () => {
        const created = await request(app).post('/api/photos').send({
            authorId,
            categoryId,
            titulo: 'Obra temporal',
            imageUrl: 'https://images.example.com/temporal.jpg',
            orientacion: 'horizontal',
            ancho: 1600,
            alto: 900,
        });

        expect((await request(app).delete(`/api/photos/${created.body.id}`)).status).toBe(204);
        expect((await request(app).get(`/api/photos/${created.body.id}`)).status).toBe(404);
    });
});