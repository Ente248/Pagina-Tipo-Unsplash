# Clon · Caleidoscopio (Sprint 1 · H1.2)

Recreación multipágina en **HTML, CSS y JavaScript puro** sin frameworks ni TypeScript, conectando tres pantallas con navegación por enlaces, parámetros en URL y estado persistente en `localStorage`.

## Páginas incluidas

- `index.html`: Portada de **Caleidoscopio** con buscador que redirige a `listado.html?q=...`, accesos directos por categoría (`listado.html?categoria=...`) y obras destacadas.
- `listado.html`: Catálogo filtrable por palabra clave, orientación (`todas`, `cuadrada`, `horizontal`, `vertical`), categoría y obras guardadas (`listado.html?guardados=1`). Cada tarjeta enlaza a `detalle.html?id=...`.
- `detalle.html`: Vista detallada de cada obra (`?id=...`) con dimensiones, orientación, licencia, etiquetas, botón de guardar/quitar de colección, descarga directa y obras relacionadas.

## Cómo probarlo

1. Abre la carpeta `clon` con **Live Server** en VS Code o ejecuta `npx serve clon`.
2. Comprueba la vista en **375 px** (móvil) y **1280 px** (escritorio) desde las herramientas de desarrollador del navegador.
