# San Diego Trail Company

Marketing website for **San Diego Trail Company**: guided horseback trail rides, ranch stays, equine programs
and horse rescue in Poway, CA.

- **Live site:** https://www.sandiegotrailcompany.com
- **Stack:** [Next.js](https://nextjs.org) 16 (App Router, static generation) + [Tailwind CSS](https://tailwindcss.com) v4
- **Hosting:** [Vercel](https://vercel.com), with Cloudflare for DNS. Until the cutover described in
  [LAUNCH.md](./LAUNCH.md), production still serves the previous Astro build (tag `astro-final`) from Cloudflare.

## Local development

Requires Node.js **22**.

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:3000
npm run build      # production build
npm start          # serve the production build at http://localhost:3000
npm run check      # lint, formatting and type checks
```

Before you push, run the full check against the production build:

```bash
npm run build && npm start
npm run verify -- http://localhost:3000
```

It checks that:

- every page answers 200
- every legacy URL redirects in one hop with its query string
- the bare domain redirects every URL to `www` in one hop
- the GTM and SEO tags are right
- page-view tracking works on in-site navigation

See [scripts/README.md](./scripts/README.md).

## Deploying

Vercel builds every push. `main` deploys to production; other branches get preview URLs. No environment
variables are required. Redirects (the legacy URL map in `public/_redirects`) and caching are configured in
`next.config.ts`.

## Pages

| Route                                           | Page                                             |
| ----------------------------------------------- | ------------------------------------------------ |
| `/`                                             | Home                                             |
| `/ride-and-learn/`                              | Ride & Learn (5 sub-pages)                       |
| `/stay-and-celebrate/`                          | Stay & Celebrate (4 sub-pages)                   |
| `/give-and-support/`                            | Give & Support                                   |
| `/about/`, `/contact/`                          | About, Contact (+ privacy, terms)                |
| `/shop/`, `/landing/`, `/events/matcha-on-ice/` | Gift certificates, services overview, event page |
| `/blog/`                                        | Journal (posts in `src/data/post/`)              |

## Project structure

```
public/              # images/, videos/, _redirects (legacy URL map): served as-is
src/
  app/               # one folder per URL; layout.tsx, globals.css, fonts.ts
  components/        # sdtc/ (header, footer), widgets/, ui/, common/, blog/, analytics/
  data/post/         # blog posts (.md / .mdx)
  lib/               # site config, metadata, blog loader, sitemap, redirects
scripts/             # verification scripts
```

## Brand tokens

Colors live in `src/app/globals.css`:

| Token         | Value     | Use                                   |
| ------------- | --------- | ------------------------------------- |
| Saddle Brown  | `#3B2314` | Headlines, nav, footer, dark sections |
| Sunbaked Gold | `#C49A3C` | CTA buttons, accents                  |
| Canyon Sage   | `#8A9E7B` | Eyebrow labels, dividers, icons       |
| Warm Linen    | `#F5F0E8` | Page background                       |
| Charcoal      | `#2C2C2C` | Body text                             |

Fonts: **Cormorant Garamond** (headings) and **DM Sans** (body), self-hosted through `next/font`.

## More documentation

- [AGENTS.md](./AGENTS.md): architecture, conventions and rules for changes
- [MIGRATION.md](./MIGRATION.md): the Astro to Next.js rebuild: decisions and verification
- [LAUNCH.md](./LAUNCH.md): cutover runbook and rollback
- [GTM-HANDOFF.md](./GTM-HANDOFF.md): what changes in Google Tag Manager and GA4
