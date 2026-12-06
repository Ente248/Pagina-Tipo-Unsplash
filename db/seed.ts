// Datos de prueba (historia H10.3). Ejecuta: npm run seed
//
// Carga 10.000 registros de prueba en `photos` (más autores, categorías,
// etiquetas, relaciones en `photo_tags` y favoritos) usando `generate_series`
// dentro de una transacción. Es reproducible al volver a ejecutarse.
import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Falta DATABASE_URL. Copia .env.example a .env.');
  process.exit(1);
}

const TOTAL_PHOTOS = 10_000;
const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query('BEGIN');

  // Limpia tablas en orden respetando claves foráneas y reinicia secuencias.
  await client.query(`
    TRUNCATE TABLE
      photo_tags,
      favorites,
      photos,
      tags,
      categories,
      authors,
      tasks
    RESTART IDENTITY CASCADE
  `);

  // 1. Autores base (10 registros reproducibles)
  await client.query(`
    INSERT INTO authors (nombre, usuario, avatar_url)
    SELECT
      'Autor Caleidoscopio ' || n,
      'autor_cale_' || n,
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80&author=' || n
    FROM generate_series(1, 10) AS n
  `);

  // 2. Categorías base (8 registros alineados con Caleidoscopio)
  await client.query(`
    INSERT INTO categories (nombre, slug)
    VALUES
      ('Naturaleza', 'naturaleza'),
      ('Arquitectura', 'arquitectura'),
      ('Minimalismo', 'minimalismo'),
      ('Retratos', 'retratos'),
      ('Viajes', 'viajes'),
      ('Tecnología', 'tecnologia'),
      ('Gastronomía', 'gastronomia'),
      ('Abstracto', 'abstracto')
  `);

  // 3. 10.000 fotos de prueba generadas con generate_series
  await client.query(
    `INSERT INTO photos (
       author_id,
       category_id,
       titulo,
       descripcion,
       image_url,
       orientacion,
       ancho,
       alto,
       descargas,
       creado_en
     )
     SELECT
       ((n - 1) % 10) + 1 AS author_id,
       ((n - 1) % 8) + 1 AS category_id,
       'Obra Caleidoscopio #' || n AS titulo,
       'Fotografía de muestra #' || n || ' catalogada en Caleidoscopio.' AS descripcion,
       'https://picsum.photos/seed/caleidoscopio-' || n || '/1200/800' AS image_url,
       CASE (n % 3)
         WHEN 0 THEN 'horizontal'
         WHEN 1 THEN 'vertical'
         ELSE 'cuadrada'
       END AS orientacion,
       CASE (n % 3)
         WHEN 0 THEN 1920
         WHEN 1 THEN 1080
         ELSE 1440
       END AS ancho,
       CASE (n % 3)
         WHEN 0 THEN 1280
         WHEN 1 THEN 1620
         ELSE 1440
       END AS alto,
       (n * 7) % 5000 AS descargas,
       now() - (n || ' minutes')::interval AS creado_en
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL_PHOTOS],
  );

  // 4. Etiquetas base (12 tags) + relación muchos a muchos en `photo_tags`
  await client.query(`
    INSERT INTO tags (nombre, slug)
    SELECT
      'Etiqueta ' || n,
      'etiqueta-' || n
    FROM generate_series(1, 12) AS n
  `);

  await client.query(
    `INSERT INTO photo_tags (photo_id, tag_id)
     SELECT
       n AS photo_id,
       ((n - 1) % 12) + 1 AS tag_id
     FROM generate_series(1, $1::int) AS n
     ON CONFLICT DO NOTHING`,
    [TOTAL_PHOTOS],
  );

  // 5. Favoritos iniciales de ejemplo en `favorites`
  await client.query(`
    INSERT INTO favorites (session_key, photo_id)
    SELECT
      'sesion-demo-caleidoscopio',
      n
    FROM generate_series(1, 25) AS n
    ON CONFLICT DO NOTHING
  `);

  await client.query('COMMIT');
  console.log(`Listo: ${TOTAL_PHOTOS.toLocaleString('es-VE')} fotos de prueba cargadas.`);
} catch (error) {
  await client.query('ROLLBACK');
  console.error('No se pudieron cargar los datos:', (error as Error).message);
  process.exitCode = 1;
} finally {
  await client.end();
}