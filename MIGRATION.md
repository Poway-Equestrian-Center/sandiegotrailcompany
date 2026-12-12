# Migration plan: Astro on Cloudflare → Next.js on Vercel

Status: **draft for review. No code has been changed.** Nothing below starts until the
owner approves this plan, including the open decisions in section 1.

Audited at `main` @ `b4512f8` (Dec 12, 2026). Build output: 27 HTML files, 25 sitemap
URLs, ~6,500 lines across pages and the custom header/footer.

## Goals (fixed requirements)

1. Rebuild the site in **Next.js (App Router), hosted on Vercel.**
2. **Cloudflare becomes DNS only** (grey-cloud records pointing at Vercel). No Pages,
   no Workers, no proxying.
3. **The site looks the same.** Pixel-level match on every page, desktop and mobile.
4. **Every URL keeps working**: each live page resolves at the same path with the same
   trailing slash, and every legacy URL still 301s to the same target.
5. **Google Ads / GTM tracking keeps working**: same GTM container, same consent
   default, same `dataLayer` events, no duplicate or missing pageviews.

## 1. Decisions needed before work starts

| #   | Decision                                                                                                                                                                                                                                                                                                                                                                                   | Recommendation                                                                                                                           |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | **This plan overrides the repo's documented hosting policy.** `AGENTS.md` says "Cloudflare only" and describes an unfinished Pages → Workers move. An unmerged branch (`claude/affectionate-thompson-wgbm90`) also records a client-account Cloudflare exception. Moving to Vercel replaces all of that.                                                                                   | Confirm Vercel. Stop the Workers migration now (no DNS cutover to the Worker). Rewrite the Deployment section of `AGENTS.md` in phase 1. |
| D2  | **Which Vercel account/team owns the project** (client's own, or Geeky Clean Technology's).                                                                                                                                                                                                                                                                                                | Whoever will own billing and the domain long term. Needed before phase 5.                                                                |
| D3  | **Blog feature flag.** `src/config.yaml` has `apps.blog.isEnabled: false`, but the blog is **live anyway**: `src/pages/blog/[...page].astro` and `[...slug].astro` are custom pages that never read the flag. The 4 posts are in the sitemap and two legacy redirects point at `/blog/first-guided-trail-ride/`. The flag only switches off AstroWind template code the site does not use. | Keep the blog live in Next.js and drop the flag. Turning the blog off would break 4 indexed URLs and 2 redirect targets.                 |
| D4  | **Two stray pages.** `/landing/` ("Our Services", built from AstroWind template widgets, indexed, in sitemap) and `/events/matcha-on-ice/` (noindex, robots-disallowed, out of sitemap).                                                                                                                                                                                                   | Port both as-is. First check Google Ads for any ad using `/landing/` as a final URL before ever removing it.                             |

## 2. What exists today (audit)

### 2.1 Live routes (all trailing-slash)

| Path                                                                  | Source                                   | Notes                                                                            |
| --------------------------------------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------- |
| `/`                                                                   | `src/pages/index.astro`                  | LocalBusiness JSON-LD                                                            |
| `/about/`                                                             | `about.astro`                            |                                                                                  |
| `/ride-and-learn/` + 5 children                                       | `ride-and-learn*.astro`                  | equus-coaching, horse-boarding, horseback-riding, kids-camps, train-with-us      |
| `/stay-and-celebrate/` + 4 children                                   | `stay-and-celebrate*.astro`              | corporate-retreats, kids-birthday-party, ranch-experience, san-diego-family-trip |
| `/give-and-support/`                                                  | `give-and-support.astro`                 |                                                                                  |
| `/shop/`                                                              | `shop.astro`                             | gift certificates                                                                |
| `/contact/`, `/contact/privacy-policy/`, `/contact/terms-of-service/` | `contact*.astro`                         | Web3Forms contact form                                                           |
| `/blog/`                                                              | `blog/[...page].astro`                   | 9 per page, client-side search; page 2+ would be `/blog/2/` (noindex)            |
| `/blog/<slug>/` ×4                                                    | `blog/[...slug].astro` + `src/data/post` | 3 `.md`, 1 `.mdx` (uses `PostCta`, `PostCallout`); og:video, JSON-LD             |
| `/landing/`                                                           | `landing/index.astro`                    | see D4                                                                           |
| `/events/matcha-on-ice/`                                              | `events/matcha-on-ice.astro`             | noindex, see D4                                                                  |
| 404 page                                                              | `404.astro`                              | must return HTTP 404                                                             |

### 2.2 Redirects

- **`public/_redirects`: 64 rules (32 legacy paths, bare + slash forms), all 301.**
  SEO-load-bearing: legacy WordPress URLs, the Sep 2026 restructure, and GSC 404 fixes.
- **`/service-area/horse-boarding/` → `/ride-and-learn/horse-boarding/`** is done by
  `src/pages/service-area/horse-boarding.astro`. In a static build this is **a 200
  page with a meta refresh, not a real 301**, and it is wrongly listed in the sitemap.
  The rebuild should turn it into a true 301 (an improvement, not a change in where
  visitors land).
- Trailing slash: Pages/Workers 308-redirect `/about` → `/about/`.

### 2.3 Tracking (Google Ads / GTM)

- GTM container **`GTM-KGZJDL64`** from `config.yaml` (`analytics.vendors.googleTagManager.id`).
  GA4 `G-9WKN8YVVT9` and Ads tags live **inside the container**, not in code.
- Load order in `<head>`: `ConsentDefault` (defines `gtag`, sets all four consent
  types to `granted`) **before** the GTM snippet. Order must be kept.
- `<noscript>` GTM iframe as first child of `<body>`.
- Custom event: `dataLayer.push({ event: 'contact_form_submit' })` after a successful
  Web3Forms submission on `/contact/`. Likely used as an Ads/GA4 conversion trigger.
- FareHarbor booking links (`fareharbor.com/embeds/book/powaytrailcompany/...`) on many
  pages. They are plain links; any cross-domain tracking is configured in GTM.
- Bing verification file `public/BingSiteAuth.xml`. `googleSiteVerificationId` is empty.

### 2.4 Other things the build produces

- `/sitemap-index.xml` + `/sitemap-0.xml` (excludes matcha-on-ice). `/sitemap` and
  `/sitemap/` 301 here, and it is likely submitted to GSC and Bing.
- `robots.txt`: `Disallow: /events/matcha-on-ice` + sitemap line.
- `_headers`: immutable cache on `/_astro/*`.
- Fonts: Google Fonts stylesheet (Cormorant Garamond, DM Sans). Theme is `light:only`.
- Web3Forms access key: `PUBLIC_WEB3FORMS_KEY` env var with a hardcoded fallback.
- Styling: Tailwind v4 classes plus heavy inline `style=""` attributes (exact hex
  colors). Small inline scripts per page (nav scroll state, carousels, blog search).

## 3. Target architecture

- **Next.js (App Router, latest stable), TypeScript, Tailwind v4** via
  `@tailwindcss/postcss`. Copy `src/assets/styles/tailwind.css` and `CustomStyles`
  variables as-is so classes resolve to the same CSS.
- **All pages statically generated** (`generateStaticParams` for blog). No server
  features needed. Vercel's default output (not `output: 'export'`) so `next.config`
  redirects return real 301s at the edge.
- **`trailingSlash: true`** in `next.config` so every URL matches today.
- **Blog:** Markdown/MDX from `content/post/` via `next-mdx-remote` (or `@next/mdx`),
  `gray-matter` frontmatter, `PostCta`/`PostCallout` as MDX components. Same slugs,
  same pagination and search behavior.
- **Metadata:** Next `generateMetadata` reproducing today's title template, description,
  canonical (absolute, trailing slash), robots, Open Graph and Twitter tags, plus the
  existing JSON-LD blocks.
- **Tracking:** a root-layout component rendering `ConsentDefault` and the GTM snippet
  as raw inline scripts in `<head>` (`next/script` with `beforeInteractive`, or plain
  `<script dangerouslySetInnerHTML>`), plus the `<noscript>` iframe. Do **not** use
  `@next/third-parties` `GoogleTagManager`: it loads after hydration and would change
  consent ordering.
- **Pageviews:** the current site is multi-page, so GTM fires one page_view per load.
  Next `<Link>` navigation is client-side and would not. **Use plain `<a>` tags for
  internal links** (keeps behavior identical), or add a route-change `dataLayer` push
  and update GTM. Recommendation: plain `<a>`.
- **Images/fonts:** keep the Google Fonts `<link>` (no `next/font`, to avoid subtle
  rendering differences). Use `<img>` with the same sources; adopt `next/image` only
  where output is verified identical.
- **Sitemap/robots:** `app/sitemap-index.xml/route.ts` and `app/sitemap-0.xml/route.ts`
  (same URLs as today) plus `app/robots.ts`.
- Delete Astro-only code: `vendor/integration`, AstroWind widgets/blog utilities that
  no page uses, `wrangler.jsonc`, `_headers`, `_redirects` (after porting).

## 4. URL preservation plan

1. Generate a **URL manifest** before any code change: every live path (section 2.1),
   every `_redirects` source with its expected status and `Location`, plus
   `/service-area/horse-boarding/`, `/sitemap-index.xml`, `/robots.txt`,
   `/BingSiteAuth.xml`, a known-404 path, and the bare (no-slash) form of each page.
2. Port `_redirects` mechanically into `next.config` `redirects()` with
   **`statusCode: 301`** instead of `permanent: true` (which sends 308); 301 matches
   today. With `trailingSlash: true` one rule per path is enough, but keep both
   forms to be safe.
3. Add `/service-area/horse-boarding/` → `/ride-and-learn/horse-boarding/` as a 301
   and drop it from the sitemap.
4. A script (`scripts/check-urls.mjs`) runs the manifest against any base URL and fails
   on any status or `Location` mismatch. Run it against the current production site to
   record the baseline, then against each Vercel preview.

## 5. "Looks the same" plan

- Capture **baseline screenshots** of every route at 390px and 1440px from the current
  production build (Playwright, full page, animations disabled).
- Port page by page, copying markup and inline styles verbatim (Astro templates map
  almost 1:1 to JSX: `class` → `className`, `style` strings → objects or kept via a
  helper, `set:html` → `dangerouslySetInnerHTML`).
- Run the same screenshots against the Vercel preview and **diff (pixelmatch)**. Target
  zero visible diffs. Any intentional difference gets listed in the PR.
- Also diff the rendered `<head>` (title, meta, canonical, JSON-LD) per page.

## 6. Phases

| Phase | Work                                                                                                                                                                                                   | Exit check                                      |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| 0     | Approve this plan and decisions D1–D4                                                                                                                                                                  | Owner sign-off                                  |
| 1     | Baselines: URL manifest + check script, screenshots, head snapshots from current prod. Update `AGENTS.md`                                                                                              | Baseline committed                              |
| 2     | Next.js scaffold on a branch: layout, header/footer, tracking, metadata, Tailwind, redirects, sitemap/robots                                                                                           | URL script passes on a Vercel preview           |
| 3     | Port pages (services, stay, give, shop, about, contact, legal), then blog + MDX, then landing/matcha/404                                                                                               | Screenshot + head diffs clean                   |
| 4     | Tracking QA on the preview: GTM Preview/Tag Assistant shows container, consent, page_view, `contact_form_submit`; one Web3Forms test submission                                                        | Tags fire as on prod                            |
| 5     | Cutover: add `www` and apex domains in Vercel; in Cloudflare, switch the records to Vercel's targets **DNS-only (grey cloud)**; apex → www redirect in Vercel                                          | URL script passes on production; GTM live check |
| 6     | Clean-up after ~1 week stable: disconnect Pages project `sdtc` and the `sandiegotrailcompany` Worker per project in the Cloudflare dashboard (never by uninstalling the GitHub App); remove Astro deps | Single deploy per push                          |

Rollback until phase 6: switch the Cloudflare DNS records back to Pages. Pages stays
connected and building until then, so rollback is one DNS change.

## 7. Risks

- **DNS cutover touches production.** Lower TTLs a day before. Vercel issues TLS once
  records point at it, so expect a short certificate window; do it at low traffic.
- **Consent / tag order** can silently change Ads conversion data. Mitigated by keeping
  raw inline scripts and the GTM Preview check in phase 4.
- **Client-side navigation** would drop pageviews (see section 3). Mitigated by plain `<a>`.
- **Redirect status 308 vs 301.** Mitigated by explicit `statusCode: 301`.
- Not verified from here: live response headers/status of the current production site
  (the audit environment cannot reach the domain). Phase 1 records them.

## 8. Out of scope

Design changes, copy changes, new pages, and moving the contact form off Web3Forms.
