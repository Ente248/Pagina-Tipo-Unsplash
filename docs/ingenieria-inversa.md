# Ingeniería inversa · Unsplash

> Historia H1.1. Estudia el sitio con las DevTools del navegador (F12) y documenta al menos
> 10 hallazgos con capturas. Guarda las capturas en `docs/img/`.
>
> Reglas: se recrea la experiencia, no la marca. No descargues sus archivos; no recrees
> pantallas de inicio de sesión ni de pago.

## 1. Estructura (pestaña Elements)

- **¿Qué etiquetas semánticas usa (`header`, `nav`, `main`, `article`…)? ¿Cuáles faltan?**
  Unsplash combina etiquetas como `<body>` (con clases de diseño y `color-scheme: light`) junto con contenedores genéricos `<div>`, listas `<ul>` / `<li>` y enlaces `<a>` para la navegación y categorías. Varios controles y bloques visuales dependen de `<div>` y clases CSS generadas o con hashes en vez de apoyarse en etiquetas semánticas explícitas en todas las zonas, y conviene revisar la jerarquía de encabezados y regiones.
- **¿Cómo está organizado el layout (Flexbox, Grid)?**
  La barra de categorías y elementos de navegación usan distribución flexible (`display: flex` y listas horizontales con desplazamiento), mientras que el feed principal organiza las fotografías en columnas verticales para lograr un efecto tipo masonry en escritorio y se adapta a una sola columna en pantallas estrechas (como `375 px`).

## 2. Sistema de diseño (pestaña Elements → Computed)

| Elemento | Valor |
| --- | --- |
| Color principal | `#767676` (`rgb(118, 118, 118)`) en enlaces de categorías y `rgb(17, 17, 17)` en trazos/íconos base |
| Color de fondo | Transparente (`rgba(0, 0, 0, 0)`) en enlaces/contenedores internos; fondo claro (`color-scheme: light`) en el documento |
| Tipografía de títulos | Familia sans-serif del sistema (`ui-sans-serif, system-ui, sans-serif`) |
| Tipografía de texto | `ui-sans-serif, system-ui, sans-serif` (renderizada en Windows con `Segoe UI Semibold` en elementos inspeccionados) |
| Tamaño base del texto | `14px` en enlaces de navegación/categorías (con `font-weight: 500`) |
| Espaciado típico | Márgenes y rellenos compactos controlados por estilos calculados y variables CSS |
| Radio de bordes | Bordes redondeados pronunciados en el buscador (`input.roundedInput-...`) y suaves en botones/tarjetas |

## 3. Red (pestaña Network → Fetch/XHR)

- **¿Qué peticiones hace al cargar? ¿A qué URL?**
  Al cargar y desplazarse por el feed, realiza peticiones `Fetch/XHR` hacia endpoints de fotografías paginadas (como `photos?page=2&per_page=24`, `photos?page=3&per_page=24`, `photos?page=4&per_page=24`), además de archivos JSON de configuración/localización (como `es.json`) y peticiones de telemetría/eventos.
- **¿Qué formato tienen los datos (JSON)? Pega un ejemplo resumido.**
  Devuelven arreglos JSON con los datos de cada fotografía y su autor. Ejemplo resumido:
  ```json
  [
    {
      "id": "DYlnqMbIN7o",
      "alternative_slugs": {
        "en": "dining-table-with-white-chairs-DYlnqMbIN7o",
        "es": "mesa-de-comedor-con-sillas-blancas-DYlnqMbIN7o"
      },
      "created_at": "2026-09-18T19:06:45Z",
      "user": {
        "for_hire": true,
        "social": {
          "instagram_username": null,
          "portfolio_url": null
        }
      }
    }
  ]

## 4. Estado (pestaña Application)

- **¿Qué guarda en la URL (parámetros)?**
  Actualiza la ruta al cambiar de categoría temática o al buscar, reflejando el tema o consulta en la dirección web y manteniendo el estado visual de navegación.
- **¿Qué guarda en cookies y localStorage?**
  - **Local Storage:** Guarda claves como `recent-searches` (historial de búsquedas recientes) y `snowplowOutQueue_sn-unsp-1` (cola de eventos/analítica).
  - **Cookies:** Guarda cookies asociadas al sitio y a servicios de analítica, sesión y consentimiento, además de referencias a orígenes de terceros.

## 5. Rendimiento y accesibilidad (pestaña Lighthouse)

| Métrica | Sitio original (Móvil / Escritorio) | Mi versión (`clon/`) |
| --- | --- | --- |
| Rendimiento | *(Puntajes de `09-auditoria_movil` y `10-auditoria_escritorio`)* | *(Puntaje de tu `clon/`)* |
| Accesibilidad | *(Puntajes de `09-auditoria_movil` y `10-auditoria_escritorio`)* | *(Puntaje de tu `clon/`)* |
| Buenas prácticas | *(Puntajes de `09-auditoria_movil` y `10-auditoria_escritorio`)* | *(Puntaje de tu `clon/`)* |

## 6. Hallazgos

| # | Hallazgo | Captura |
| --- | --- | --- |
| 1 | **Estructura y buscador:** La interfaz combina elementos semánticos y contenedores flexibles/grid, con campo de búsqueda accesible. | `![Estructura](img/01-estructura.png)` |
| 2 | **Sistema tipográfico:** Utiliza la pila de fuentes del sistema (`ui-sans-serif, system-ui, sans-serif`) y tamaños base como `14px` en navegación/categorías. | `![Diseño tipográfico](img/02-diseño.png)` |
| 3 | **Bordes y colores:** Emplea variables CSS y valores de color/bordes en sus componentes y controles. | `![Bordes y colores](img/03-bordes_colores.png)` |
| 4 | **Adaptación por ancho/largo (`375 px` vs `1280 px`):** Ajusta columnas y disposición entre vistas estrechas de móvil y vistas amplias de escritorio. | `![Ancho y largo responsivo](img/04-ancho_largo.png)` |
| 5 | **Peticiones de datos (`Fetch/XHR`):** Al hacer scroll o filtrar, realiza peticiones paginadas (`photos?page=...`) devolviendo datos en formato JSON. | `![Petición de datos](img/05-peticion_datos.png)` |
| 6 | **Carga de imágenes y recursos:** Descarga imágenes de la galería junto con recursos estáticos y scripts en la pestaña de red. | `![Carga de imágenes](img/06-carga_imagenes.png)` |
| 7 | **Almacenamiento local y cookies:** Almacena `recent-searches` y `snowplowOutQueue_sn-unsp-1` en `localStorage`, además de cookies de sesión/analítica y orígenes de terceros. | `![Almacenamiento local](img/07-almacenamiento_local.png)` |
| 8 | **Estado en la URL:** Refleja categorías/búsquedas en la URL y actualiza el estado activo en la interfaz. | `![URL y estado](img/08-URL.png)` |
| 9 | **Auditoría Lighthouse en móvil:** Registra los puntajes y diagnósticos en entorno móvil simulado. | `![Auditoría móvil](img/09-auditoria_movil.png)` |
| 10 | **Auditoría Lighthouse en escritorio:** Registra los puntajes y diagnósticos en entorno de escritorio como base comparativa. | `![Auditoría escritorio](img/10-auditoria_escritorio.png)` |

## 7. Tres mejoras que hice en mi versión (H1.3)

1. **Menos peso y sin rastreadores de terceros:** Al construir `clon/` con HTML, CSS y JavaScript puro y datos locales sin scripts de telemetría ni publicidad externa, se reduce el consumo de red y se acelera la carga inicial.
2. **Contraste claro y accesibilidad semántica:** Uso de etiquetas semánticas (`<header>`, `<nav>`, `<main>`, `<article>`, `<dialog>`), contraste legible en textos y botones, y descripciones `alt` claras en las imágenes.
3. **Estabilidad de diseño (*CLS*) y responsividad (`375 px` y `1280 px`):** Reserva de proporción en las tarjetas para evitar saltos visuales al cargar imágenes y disposición adaptable sin desbordes entre `375 px` y `1280 px`.