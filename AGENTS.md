# San Diego Trail Company: Agent Instructions

## Project overview

Marketing site for San Diego Trail Company (guided trail rides, ranch stays, equine programs and horse rescue
in Poway, CA). Built with **Next.js** (App Router, React Server Components) and **Tailwind CSS v4**. Every
page is generated statically at build time.

It was rebuilt from an Astro 6 / AstroWind site. The Astro source is at the git tag `astro-final`.
[MIGRATION.md](./MIGRATION.md) records what was ported and why. [LAUNCH.md](./LAUNCH.md) is the cutover runbook.
[GTM-HANDOFF.md](./GTM-HANDOFF.md) covers tracking.

**Stack:**

- Next.js 16.5
- React 19.3
- TypeScript 6
- Tailwind CSS 4.3
- MDX via `next-mdx-remote`
- ESLint 9 + Prettier

All versions are pinned exactly in `package.json`.

## Quick reference

| Command                   | Purpose                                                                        |
| ------------------------- | ------------------------------------------------------------------------------ |
| `npm run dev`             | Dev server at http://localhost:3000                                            |
| `npm run build`           | Production build (`.next/`)                                                    |
| `npm start`               | Serve the production build at http://localhost:3000                            |
| `npm run check`           | ESLint + Prettier check + type check (`next typegen`, `tsc`)                   |
| `npm run fix`             | Auto-fix ESLint + Prettier issues                                              |
| `npm run verify -- <url>` | Routes, redirects, apex, page code and dataLayer checks against a running site |

**Node.js:** 22.x.

## Rules that protect the business

- **No URL may 404.** `public/_redirects` is the legacy WordPress and restructure URL map, about 64 rules.
  Many came from Search Console 404 reports, and ad traffic still lands on them. `next.config.ts` reads that
  file and serves each rule as a single 301 that keeps the query string (`gclid`, `utm_*`). **Never delete a
  rule.** To add one, add a line to `public/_redirects`, in either the bare or the trailing-slash form; both are
  handled. Then run `npm run verify`.
- **Do not change FareHarbor link URLs or the FareHarbor embed script.** Booking links go through
  `~/components/common/Link`, which adds `data-track="book-now"` for the GTM click trigger.
- **Tracking runs only through Google Tag Manager** (`GTM-KGZJDL64` in `src/lib/config.ts`). Never hard-code
  a GA4 or Google Ads tag. The consent default must stay directly before the GTM loader in `<head>`
  (`src/components/analytics/GoogleTagManager.tsx`).
- **Every internal link goes through `~/components/common/Link`.** It uses `next/link` for client-side
  navigation. `PageViewTracker` pushes a `page_view` dataLayer event after each client-side navigation, and
  GTM's page-view tags depend on it. A raw `<a href="/…">` works, but it does a full page reload.
- **The bare domain redirects to `www` in the app**, not in Vercel's domain settings: the host rules at the top
  of `redirects()` send every apex URL, legacy ones included, to its final `www` page in one 301. Keep them first.
- **Do not set `output: 'export'`** in `next.config.ts`. It disables `redirects()` and image optimization.
- **Keep `trailingSlash: true` and `skipTrailingSlashRedirect: true`** with the normalization rules at the end
  of `redirects()`. Together they give every legacy URL exactly one hop (see the comments in `next.config.ts`).

## Deployment

**Target: Vercel, with Cloudflare kept for DNS only.** Until the cutover in [LAUNCH.md](./LAUNCH.md),
production still serves the Astro build from Cloudflare, and `main` still holds the Astro source.

| Setting         | Value                                                               |
| --------------- | ------------------------------------------------------------------- |
| Framework       | Next.js (Vercel detects it)                                         |
| Build command   | `npm run build`                                                     |
| Install command | `npm ci`                                                            |
| Node version    | 22.x                                                                |
| Env variables   | none required (`NEXT_PUBLIC_WEB3FORMS_KEY` is an optional override) |

There is no `vercel.json`. Redirects and headers live in `next.config.ts`, so `next start` behaves like
production and the verify scripts can test it locally.

**Account ownership: GCT-owned.** Client sites are hosted in Geeky Clean Technology accounts, not the
client's own. This is a standing policy, not a per-site choice.

### Leftovers from Cloudflare hosting

These stay until the cutover cleanup in LAUNCH.md is approved:

- `wrangler.jsonc`
- `public/_headers`
- `legacy/`

Cloudflare Pages (project `sdtc`) and Workers Builds (`sandiegotrailcompany`) are still connected to this
repo. Their builds of any non-Astro commit fail, which is harmless because a failed build leaves the live
deployment in place. **Never disconnect them by uninstalling the Cloudflare GitHub App:** both integrations
share it. Disconnect each project in the Cloudflare dashboard instead.

## Architecture

```
src/
  app/                    # App Router: one folder per URL, each with page.tsx
    layout.tsx            # <html>, fonts, GTM, header, footer, PageViewTracker
    globals.css           # Tailwind v4 theme, brand variables, site-specific CSS
    fonts.ts              # next/font: DM Sans (body) + Cormorant Garamond (headings)
    not-found.tsx         # 404 page (noindex, no canonical)
    robots.ts, sitemap.ts, sitemap-index.xml/, sitemap-0.xml/
    blog/                 # Journal index and [slug] (posts and pages 2+)
    contact/              # ContactForm.tsx is the only form (web3forms)
  components/
    analytics/            # GoogleTagManager, PageViewTracker
    common/               # Link, Image (next/image), Icon (tabler), JsonLd, IntersectObserver
    sdtc/                 # Header, Footer, ServiceCard: site-specific
    ui/ + widgets/        # AstroWind-derived widgets (Hero, Content, Steps, FAQs, CallToAction…)
    blog/                 # Post body (MDX), cards, share bar, search
  data/post/              # Blog posts (.md / .mdx)
  lib/
    config.ts             # SITE, METADATA, ANALYTICS, BOOK_URL
    metadata.ts           # buildMetadata(): title template, canonical, OG, robots
    legacyRedirects.ts    # parses public/_redirects for next.config.ts
    posts.ts, postMeta.ts # blog loader (gray-matter + zod) and post metadata
    sitemap.ts            # STATIC_PATHS: add new pages here
    css.ts                # css('a:b;c:d') → React style object
public/                   # images/, videos/, _redirects, BingSiteAuth.xml: served as-is
scripts/                  # verification scripts (see scripts/README.md)
```

**Path alias:** `~/` maps to `src/`.

**Server first.** Pages and most components are server components. Only interactive pieces are
`'use client'`:

- the header menu
- the contact form
- blog search and share
- `PageViewTracker`
- `IntersectObserver`

Keep it that way: client JavaScript is what costs mobile Lighthouse points.

### Pages and metadata

Each page exports `metadata` built with `buildMetadata({ title, description, path })`. `path` is the page's
URL with its trailing slash; it sets the canonical and `og:url`. Titles go through the
`%s | San Diego Trail Company` template unless `ignoreTitleTemplate` is set. Structured data goes in
`<JsonLd data={…} />`.

### Styling

Tailwind v4 is configured CSS-first in `src/app/globals.css`:

- `@theme` tokens: `primary`, `secondary`, `accent`, `default`, `muted`
- `@utility` classes: `btn`, `btn-primary`, `bg-page`…
- brand variables under `:root`

The site is light-only; there is no dark mode. Use `twMerge`/`clsx` when a component accepts class
overrides.

| Brand color   | Value     | Use                                   |
| ------------- | --------- | ------------------------------------- |
| Saddle Brown  | `#3B2314` | Headlines, nav, footer, dark sections |
| Sunbaked Gold | `#C49A3C` | CTA buttons, accents                  |
| Canyon Sage   | `#8A9E7B` | Eyebrow labels, dividers, icons       |
| Warm Linen    | `#F5F0E8` | Page background                       |
| Charcoal      | `#2C2C2C` | Body text                             |

Fonts come from `next/font`. Refer to them as `var(--font-dm-sans)` and `var(--font-cormorant)`, never by family name.

### Images

- Use `next/image`, directly or through `~/components/common/Image`, for `<img>` content.
- Hero images get `priority` or `loading="eager"`; images further down the page stay lazy.
- Many hand-written sections use CSS `background-image` on `/images/...`. That is intentional (MIGRATION.md
  R4).
- Remote images are allowed only from `images.unsplash.com` and `cdn.pixabay.com` (`next.config.ts`).

### Blog

Posts live in `src/data/post/`. The frontmatter schema is the zod schema in `src/lib/posts.ts`, and an invalid
post fails the build. `.mdx` posts can use `<PostCta>` and `<PostCallout>` only. Their
`import … from '~/components/blog/X.astro'` lines are kept for history and stripped at render time; any
other import fails the build.

## Skills

Step-by-step guides in `.agents/skills/`:

- `add-page.md`
- `add-blog-post.md`
- `add-component.md`
- `styling.md`

## Verification checklist

After any change:

1. `npm run check` passes.
2. `npm run build` succeeds.
3. `npm start`, then `npm run verify -- http://localhost:3000`. All five checks must pass. A new page also
   needs adding to `ROUTES` in `scripts/lib/routes.mjs` and to `STATIC_PATHS` in `src/lib/sitemap.ts`.
   `check-head` compares SEO tags with `scripts/baseline/astro-pages.json`: when you change a title,
   description or booking link on purpose, update that page's entry in the same commit.
4. For visual changes: `scripts/screenshots.mjs` before and after, then `scripts/compare-screenshots.py`.
5. Check by eye in a browser: homepage, a page with a video hero, the mobile menu, a blog post.
