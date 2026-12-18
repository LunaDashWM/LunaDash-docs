# LunaDash-docs

The website of [LunaDash](https://github.com/LuYishan-4/LunaDash), a Wayland compositor on the
[KrakenWX](https://github.com/LunaDashWM/KrakenWX) display server. It has four parts: the
introduction, installation, the supported distributions and the configuration reference.
It is an [Astro](https://astro.build) static site.

## Develop

```sh
npm ci
npm run dev        # http://localhost:4321/LunaDash-docs/
npm run build      # static site in dist/
```

`SITE_URL` and `BASE_PATH` set where the site is published (default
`https://lunadashwm.github.io` and `/LunaDash-docs`).

## Layout

| Path | What it holds |
| --- | --- |
| `src/pages/` | one file per page: `index.astro`, `install.astro`, `distributions.astro` and `configuration/` |
| `src/data/preferences.ts` | the `[preferences]` reference, kept in step with LunaDash's `src/config/desktop/` |
| `src/lib/site.ts` | links and the navigation; add a page there to put it in the sidebar, pager and sitemap |
| `src/layouts/` | `BaseLayout` (header, footer, theme) and `DocsLayout` (sidebar, table of contents) |
| `src/styles/global.css` | the theme: colour tokens for light and dark mode, layout and components |

The configuration pages describe LunaDash's code; when an option, default or range changes there,
change it here too.

## Deploy

`.github/workflows/pages.yml` builds the site on every push to `main` and publishes it to GitHub
Pages. Enable it once under **Settings → Pages → Source: GitHub Actions**.
