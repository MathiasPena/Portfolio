# Portfolio de Mathias Pena

Sitio estático en inglés (`/`) y español (`/es/`), hecho con [Astro](https://astro.build) y TypeScript.
Publicado en https://mathiaspena.github.io/Portfolio/

- `src/i18n/content.ts`: todos los textos. Es el único archivo a tocar para actualizar el contenido.
- `src/components/`: la página, los logos (de simple-icons, dibujados al compilar) y los íconos propios.
- `src/scripts/map.ts`: el fondo (las cinco líneas, la membrana y las cañerías) y los recorridos de costado. Las líneas se calculan midiendo el HTML y quedan quietas si el sistema pide menos movimiento.
- `public/`: CV en PDF (sin teléfono) y los videos del proyecto final, que se bajan recién al darles play.

```bash
npm install
npm run dev      # desarrollo
npm run check    # tipos
npm run build    # genera dist/
```

Cada push a `main` publica con GitHub Actions. En Settings > Pages, la fuente tiene que ser "GitHub Actions".
