# Demo de reservas: Aquiles Rental & Outdoors

Maqueta navegable, sin backend, para mostrar el producto a locales de alquiler de equipos de montaña.

- `/` es la página de reservas del turista (español, inglés y portugués).
- `/panel/` es el panel del dueño.

Los precios, el stock y las reservas son de ejemplo. Las fotos son de Unsplash (licencia libre).

## Cómo está armada la página del turista

- `index.html`: la cáscara.
- `theme.css`: todo el estilo del local.
- `local.js`: contenido y configuración del local (logo, textos, fotos, equipos, precios, temporadas, reglas de seña).
- `app.js`: la lógica común.

Para hacer la página de otro local se reescriben `theme.css` y `local.js`.
