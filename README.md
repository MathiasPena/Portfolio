# Mathias Pena, portfolio

**[mathiaspena.github.io/Portfolio](https://mathiaspena.github.io/Portfolio/)** in English, and [in Spanish](https://mathiaspena.github.io/Portfolio/es/).

![Home page: five colored lines, one per area, going down into the page](docs/home.png)

The site is drawn like a subway map. Each line is an area I work in (backend, data, cloud, frontend and AI), and it runs through the whole page, stopping at the jobs, systems and studies where I used it.

![Systems section: each system is a station on a line](docs/work.png)

## How it works

- **The map is measured, not drawn by hand.** `src/scripts/map.ts` reads the position of the HTML and routes the lines on a canvas, so they follow the content at any width and in both languages.
- **It loads light.** The page is static, and the project videos are only downloaded when someone plays them.
- **It works without the extras.** Without JavaScript all the content is still there, and the animation stops if the system asks for reduced motion.

Built with [Astro](https://astro.build), TypeScript and plain CSS, with no UI framework. Logos come from [Simple Icons](https://simpleicons.org), and Grok's from [Lobe Icons](https://github.com/lobehub/lobe-icons).

## Run it

Needs Node.js 22.12 or later.

```bash
npm install
npm run dev      # local server
npm run check    # type check
npm run build    # static site in dist/
```

| Path | What is there |
|---|---|
| `src/i18n/content.ts` | All the text, in both languages |
| `src/components/` | The page, the logos and the icons |
| `src/scripts/map.ts` | The lines, the background and the horizontal sections |
| `src/styles/global.css` | All the styles |
| `public/` | CVs and project videos |

Every push to `main` is published to GitHub Pages by `.github/workflows/deploy.yml`. The Pages source has to be set to "GitHub Actions".
