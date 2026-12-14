# legacy/

Files kept from the Astro site (tag `astro-final`) while it is rebuilt in Next.js. Nothing here is built
or served. Each file is deleted once its contents have been ported, and that is recorded in MIGRATION.md.

| Path | What it is | Ported to |
| --- | --- | --- |
| `astro/assets/styles/tailwind.css` | Tailwind v4 theme tokens and utilities | `src/app/globals.css` |
| `astro/CustomStyles.astro` | Brand CSS variables, body font, selection colour | `src/app/globals.css` |
| `astro/config.yaml` | Site name, URL, default SEO metadata, GTM ID | `src/lib/config.ts` |
| `astro/assets/favicons/` | favicon.ico, favicon.svg, apple-touch-icon.png | `src/app/` file conventions |
| `astro/assets/images/` | Default OG image, Rowdy Moms OG image, unused template images | `src/assets/images/` |

The full Astro source (pages, layouts, components) is unchanged at tag `astro-final` and on `main`.
