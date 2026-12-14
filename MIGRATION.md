# Astro → Next.js migration plan

Status: port complete and verified (Phases 1–4 approved at Checkpoints 1–3). Phase 5 docs written. Next:
the pull request into `main`, then the cutover in [LAUNCH.md](./LAUNCH.md).
Source of truth: `main` @ `b4512f8` (Astro 6.4, Tailwind 4.3, AstroWind 1.0.0-beta.63).
Target: Next.js 16.5 (App Router) + React 19.3 + Tailwind CSS 4.3, Node 22, on Vercel. Cloudflare stays DNS-only.

Everything in this document comes from reading the source and from a local `npm run build` of the Astro
site (27 HTML pages, `dist/`). Sections 1–7 are the plan as approved at Checkpoint 1; sections 8 and 9 record
what was done and measured.

---

## Decisions (Checkpoint 1)

| #   | Decision                                                                                                                                 |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Q1  | The blog stays **live**: `/blog/` and all 4 posts, same slugs, dates, pagination and search.                                             |
| Q2  | Tracking approach **(b)**: `page_view` dataLayer event on client-side route changes, none on first load; internal links use `next/link`. |
| Q3  | Fonts: DM Sans and Cormorant Garamond self-hosted with `next/font/google`.                                                               |
| Q4  | `public/robots.txt` moves to `legacy/` and `app/robots.ts` serves the same content.                                                      |
| Q5  | `/landing/` keeps its current double title suffix ("Our Services \| San Diego Trail Company \| San Diego Trail Company") for parity.     |
| Q6  | All work goes on `nextjs-rebuild`. The session branch is not used.                                                                       |

## 1. Route inventory

### 1.1 Check against the route list in the brief

| Result                                       | Detail                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Listed and present                           | All 22 page routes in the brief exist in `src/pages/` and build to HTML.                                                                                                                                                                                                                                               |
| **Present but not in the list**              | None as a page source file. But the blog route `blog/[...slug]` builds **4 live posts** (see 1.3).                                                                                                                                                                                                                     |
| Listed but absent                            | None.                                                                                                                                                                                                                                                                                                                  |
| **Listed as a page, but it is a redirect**   | `/service-area/horse-boarding/` is `Astro.redirect(..., 301)`. In static output Astro can't send a 301, so it builds a `200` HTML page with `<meta http-equiv="refresh" content="0;url=/ride-and-learn/horse-boarding/">`, `noindex`, and a canonical pointing at the target. It's also listed in the current sitemap. |
| Not a page, but a URL that must keep working | `/sitemap-index.xml`, `/sitemap-0.xml`, `/robots.txt`, `/BingSiteAuth.xml`, everything under `/images/` and `/videos/`.                                                                                                                                                                                                |
| No RSS feed exists                           | `@astrojs/rss` is installed but there is no `rss.xml` page. The only RSS references are in the unused AstroWind `navigation.ts` and `widgets/Header.astro`. Nothing to port.                                                                                                                                           |

### 1.2 Route table

Titles, canonicals and robots are taken from the built Astro HTML and are the targets for the Phase 4
view-source check. The canonical is always `https://www.sandiegotrailcompany.com` + the path.

| URL                                                        | Source file                                                                               | Next.js route                                                                                     | Title as rendered today                                                                                         | Robots                                                                 |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `/`                                                        | `src/pages/index.astro`                                                                   | `app/page.tsx`                                                                                    | San Diego Trail Company – Guided Trail Rides, Ranch Stays & Equine Programs in Poway, CA (default, no template) | index, follow                                                          |
| `/about/`                                                  | `about.astro`                                                                             | `app/about/page.tsx`                                                                              | About Us – Our Story \| SDTC                                                                                    | index, follow                                                          |
| `/contact/`                                                | `contact.astro`                                                                           | `app/contact/page.tsx`                                                                            | Contact \| SDTC                                                                                                 | index, follow                                                          |
| `/contact/privacy-policy/`                                 | `contact/privacy-policy.astro`                                                            | `app/contact/privacy-policy/page.tsx`                                                             | Privacy Policy \| SDTC                                                                                          | index, follow                                                          |
| `/contact/terms-of-service/`                               | `contact/terms-of-service.astro`                                                          | `app/contact/terms-of-service/page.tsx`                                                           | Terms of Service \| SDTC                                                                                        | index, follow                                                          |
| `/shop/`                                                   | `shop.astro`                                                                              | `app/shop/page.tsx`                                                                               | Gift Certificates – Give a Day at the Ranch in Poway, CA \| SDTC                                                | index, follow                                                          |
| `/give-and-support/`                                       | `give-and-support.astro`                                                                  | `app/give-and-support/page.tsx`                                                                   | Give & Support – Donate, Sponsor & Adopt Rescue Horses in Poway, CA \| SDTC                                     | index, follow                                                          |
| `/landing/`                                                | `landing/index.astro`                                                                     | `app/landing/page.tsx`                                                                            | Our Services \| SDTC \| SDTC (**double suffix today**, see 7)                                                   | index, follow                                                          |
| `/events/matcha-on-ice/`                                   | `events/matcha-on-ice.astro`                                                              | `app/events/matcha-on-ice/page.tsx`                                                               | Matcha on Ice × Rustic Ranch Horseback Rides \| Poway, CA \| SDTC                                               | **noindex, nofollow**; excluded from sitemap; `Disallow` in robots.txt |
| `/ride-and-learn/`                                         | `ride-and-learn.astro`                                                                    | `app/ride-and-learn/page.tsx`                                                                     | Ride & Learn – Trail Rides, Horse Lessons, Kids Camps & Equus Coaching \| SDTC                                  | index, follow                                                          |
| `/ride-and-learn/horseback-riding/`                        | `ride-and-learn/horseback-riding.astro`                                                   | `app/ride-and-learn/horseback-riding/page.tsx`                                                    | Horseback Riding in San Diego – Guided Trail Rides & Lessons in Poway, CA \| SDTC                               | index, follow                                                          |
| `/ride-and-learn/horse-boarding/`                          | `ride-and-learn/horse-boarding.astro`                                                     | `app/ride-and-learn/horse-boarding/page.tsx`                                                      | Horse Boarding at Poway Equestrian Center \| SDTC                                                               | index, follow                                                          |
| `/ride-and-learn/kids-camps/`                              | `ride-and-learn/kids-camps.astro`                                                         | `app/ride-and-learn/kids-camps/page.tsx`                                                          | Kids Summer Camp \| SDTC                                                                                        | index, follow                                                          |
| `/ride-and-learn/train-with-us/`                           | `ride-and-learn/train-with-us.astro`                                                      | `app/ride-and-learn/train-with-us/page.tsx`                                                       | Bring Your Training Program to Poway Equestrian Center \| SDTC                                                  | index, follow                                                          |
| `/ride-and-learn/equus-coaching/`                          | `ride-and-learn/equus-coaching.astro`                                                     | `app/ride-and-learn/equus-coaching/page.tsx`                                                      | Equus Coaching in San Diego – Equine-Assisted Personal Growth in Poway, CA \| SDTC                              | index, follow                                                          |
| `/stay-and-celebrate/`                                     | `stay-and-celebrate.astro`                                                                | `app/stay-and-celebrate/page.tsx`                                                                 | Stay & Celebrate – Ranch Stays, Birthday Parties, Weddings & Events in Poway, CA \| SDTC                        | index, follow                                                          |
| `/stay-and-celebrate/kids-birthday-party/`                 | `stay-and-celebrate/kids-birthday-party.astro`                                            | `app/stay-and-celebrate/kids-birthday-party/page.tsx`                                             | Kids Birthday Parties in San Diego – Pony Rides & Ranch Parties in Poway, CA \| SDTC                            | index, follow                                                          |
| `/stay-and-celebrate/corporate-retreats/`                  | `stay-and-celebrate/corporate-retreats.astro`                                             | `app/stay-and-celebrate/corporate-retreats/page.tsx`                                              | Corporate Retreats & Team Building in San Diego \| SDTC                                                         | index, follow                                                          |
| `/stay-and-celebrate/ranch-experience/`                    | `stay-and-celebrate/ranch-experience.astro`                                               | `app/stay-and-celebrate/ranch-experience/page.tsx`                                                | The Ranch Experience – Dude Ranch Stays in Poway, CA \| SDTC                                                    | index, follow                                                          |
| `/stay-and-celebrate/san-diego-family-trip/`               | `stay-and-celebrate/san-diego-family-trip.astro`                                          | `app/stay-and-celebrate/san-diego-family-trip/page.tsx`                                           | San Diego Family Trips – Horseback Riding & Ranch Days in Poway, CA \| SDTC                                     | index, follow                                                          |
| `/service-area/horse-boarding/`                            | `service-area/horse-boarding.astro` (meta refresh)                                        | **`redirects()` entry, real 301** → `/ride-and-learn/horse-boarding/` (both forms). No page file. | —                                                                                                               | —                                                                      |
| `/blog/`                                                   | `blog/[...page].astro`                                                                    | `app/blog/page.tsx` (+ `app/blog/page/[n]` only if >9 posts, see 1.3)                             | Journal \| SDTC                                                                                                 | index, follow                                                          |
| `/blog/first-guided-trail-ride/`                           | `src/data/post/first-guided-trail-ride.md`                                                | `app/blog/[slug]/page.tsx` + `generateStaticParams`                                               | What to Expect on Your First Guided Trail Ride (no suffix, by length rule)                                      | index, follow                                                          |
| `/blog/golden-hour-canyon-rides/`                          | `…/golden-hour-canyon-rides.md`                                                           | same                                                                                              | Golden Hour in the Canyon: Why Sunset Is the Best Time to Ride                                                  | index, follow                                                          |
| `/blog/rescue-rehab-retire-our-horses/`                    | `…/rescue-rehab-retire-our-horses.md`                                                     | same                                                                                              | Rescue, Rehab, Retire: The Horses Behind Our Mission                                                            | index, follow                                                          |
| `/blog/rowdy-moms-two-year-anniversary-ranch-celebration/` | `…/rowdy-moms-…-celebration.mdx`                                                          | same                                                                                              | A Little Ranch Adventure: Celebrate Rowdy Moms with San Diego Trail Company                                     | index, follow                                                          |
| 404                                                        | `404.astro`                                                                               | `app/not-found.tsx`                                                                               | Page Not Found \| SDTC                                                                                          | today: index, follow; canonical `/404/` (see 7)                        |
| `/sitemap-index.xml`                                       | `@astrojs/sitemap`                                                                        | `app/sitemap-index.xml/route.ts` (static route handler)                                           | —                                                                                                               | —                                                                      |
| `/sitemap-0.xml`                                           | `@astrojs/sitemap`                                                                        | `app/sitemap-0.xml/route.ts` (static), or `app/sitemap.ts` + a rewrite                            | —                                                                                                               | —                                                                      |
| `/robots.txt`                                              | `public/robots.txt`, rewritten at build by the AstroWind integration to append `Sitemap:` | `app/robots.ts` (and remove `public/robots.txt` from serving, see 4)                              | —                                                                                                               | —                                                                      |
| `/BingSiteAuth.xml`                                        | `public/`                                                                                 | `public/` (unchanged)                                                                             | —                                                                                                               | —                                                                      |

(SDTC = "San Diego Trail Company")

### 1.3 The blog is live, not disabled

`src/config.yaml` sets `apps.blog.isEnabled: false`, but that flag only gates the **AstroWind template's**
blog pages, which were already removed. The site's own pages, `src/pages/blog/[...page].astro` and
`[...slug].astro`, don't read the flag. The current production build therefore publishes:

- `/blog/` plus the 4 posts above (all `draft: false` or unset),
- all of them in `sitemap-0.xml`,
- a "Blog" item in the header and footer navigation,
- **three legacy 301s whose destination is `/blog/first-guided-trail-ride/`**.

The brief says "keep it disabled". Doing that would 404 five live, indexed URLs and break three
redirects, which conflicts with the "no URL may 404" rule. **My recommendation: port the blog as it
behaves today (live), with the same slugs, dates, pagination size (9) and client-side search.** I
won't build it as disabled unless you confirm. See open question Q1.

---

## 2. Component map

### 2.1 Layouts

| Astro                                                                            | Used by                          | React equivalent                                                                       |
| -------------------------------------------------------------------------------- | -------------------------------- | -------------------------------------------------------------------------------------- |
| `layouts/Layout.astro` (html/head/body, consent, GTM, fonts, favicons, metadata) | everything via SiteLayout        | `app/layout.tsx` (root layout)                                                         |
| `layouts/SiteLayout.astro` (skip link + sdtc Header + `<main>` + sdtc Footer)    | all 26 pages + 404               | also `app/layout.tsx`: every route uses it, so it doesn't need to be a separate layout |
| `layouts/PageLayout.astro`, `LandingLayout.astro`, `MarkdownLayout.astro`        | **nothing** (AstroWind template) | dropped                                                                                |

### 2.2 Site components (port exactly)

| Astro                    | React                                                                                          | Notes                                                                                                                                                                                                                                                                                                                               |
| ------------------------ | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sdtc/Header.astro`      | `components/sdtc/Header.tsx` (server) + `components/sdtc/MobileNavToggle.tsx` (`"use client"`) | Active-link state now comes from `usePathname()`, so the nav list moves into a small client component, or the active state is set in CSS. Keep the markup, inline styles and ids identical. The scroll handler sets the same background in both branches and only toggles shadow and border. Port it as-is in the client component. |
| `sdtc/Footer.astro`      | `components/sdtc/Footer.tsx` (server) + `components/sdtc/CurrentYear.tsx` (`"use client"`)     | The year script is kept as a tiny client island so the year stays current without a rebuild.                                                                                                                                                                                                                                        |
| `sdtc/ServiceCard.astro` | `components/sdtc/ServiceCard.tsx` (server)                                                     | The scoped `<style>` (carousel keyframes) moves to the global CSS file.                                                                                                                                                                                                                                                             |

### 2.3 AstroWind pieces that are actually used (port)

Only 6 widgets are used, all by 6 pages: `landing`, `shop`, `kids-birthday-party`, `ranch-experience`,
`san-diego-family-trip`. Everything else is hand-written page markup.

| Astro                                                                                                               | Used by                                                            | React                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `widgets/Hero.astro`                                                                                                | shop, kids-birthday-party, ranch-experience, san-diego-family-trip | `components/widgets/Hero.tsx`                                                                                                                                                                                                   |
| `widgets/HeroText.astro`                                                                                            | landing                                                            | `components/widgets/HeroText.tsx`                                                                                                                                                                                               |
| `widgets/Content.astro`                                                                                             | landing, shop, the 3 stay-and-celebrate subpages                   | `components/widgets/Content.tsx`                                                                                                                                                                                                |
| `widgets/Steps.astro`                                                                                               | shop, kids-birthday-party                                          | `components/widgets/Steps.tsx`                                                                                                                                                                                                  |
| `widgets/FAQs.astro`                                                                                                | shop, 3 stay-and-celebrate subpages                                | `components/widgets/FAQs.tsx`                                                                                                                                                                                                   |
| `widgets/CallToAction.astro`                                                                                        | shop, 3 stay-and-celebrate subpages                                | `components/widgets/CallToAction.tsx`                                                                                                                                                                                           |
| `ui/Button.astro`, `ui/Headline.astro`, `ui/WidgetWrapper.astro`, `ui/Timeline.astro`                               | the widgets above                                                  | `components/ui/*.tsx`                                                                                                                                                                                                           |
| `common/Image.astro` (astro:assets + unpic)                                                                         | Hero, Content, Steps                                               | `components/common/Image.tsx` wrapping `next/image`, with `images.unsplash.com` in `remotePatterns`                                                                                                                             |
| `blog/PostShare.astro` (share bar + client script)                                                                  | blog post page                                                     | `components/blog/PostShare.tsx` (`"use client"`)                                                                                                                                                                                |
| `blog/PostCta.astro`, `blog/PostCallout.astro`                                                                      | `rowdy-moms-….mdx`                                                 | `components/blog/PostCta.tsx`, `PostCallout.tsx`, passed to MDX as components                                                                                                                                                   |
| `astro-icon` `<Icon name="tabler:…">`                                                                               | almost every page                                                  | `components/common/Icon.tsx`: a **server** component that renders inline SVG from `@iconify-json/tabler` via `@iconify/utils`. Same markup as astro-icon, no client JS, no runtime fetch. 66 distinct `tabler:` icons are used. |
| `common/ConsentDefault.astro`, `GoogleTagManager.astro`, `GoogleTagManagerNoscript.astro`                           | Layout                                                             | inline in `app/layout.tsx` (see 3.1)                                                                                                                                                                                            |
| `common/Metadata.astro` (astro-seo + lodash.merge)                                                                  | Layout                                                             | Next Metadata API: defaults in `app/layout.tsx`, `export const metadata` per page, `generateMetadata` for posts                                                                                                                 |
| `common/CommonMeta.astro`                                                                                           | Layout                                                             | charset and viewport are emitted by Next automatically. `<link rel="sitemap">` is added via `metadata.other` or an explicit `<link>`                                                                                            |
| `Favicons.astro`                                                                                                    | Layout                                                             | `app/favicon.ico`, `app/icon.svg`, `app/apple-icon.png` (Next file conventions). The mask-icon is added explicitly.                                                                                                             |
| `CustomStyles.astro` (`:root` vars, body font, `::selection`)                                                       | Layout                                                             | moved into `app/globals.css`                                                                                                                                                                                                    |
| page-level `<script type="application/ld+json">` (14 pages)                                                         | pages                                                              | `<script type="application/ld+json" dangerouslySetInnerHTML>` in each page, with the same JSON                                                                                                                                  |
| page-level inline scripts: contact form (web3forms + `contact_form_submit`), blog search, blog reduced-motion video | contact, blog                                                      | `"use client"` components: `ContactForm.tsx`, `BlogSearch.tsx`, `PostVideo.tsx`                                                                                                                                                 |

Unlisted: `Logo.astro` and `common/SiteVerification.astro` (`googleSiteVerificationId` is empty) are
unused. SiteVerification becomes a no-op `metadata.verification` entry that I can fill if you give me an ID.

### 2.4 Dropped (unused AstroWind template code)

Nothing in the live site renders these. Dropping them changes no output.

- Widgets: `Announcement`, `BlogHighlightedPosts`, `BlogLatestPosts`, `Brands`, `Contact`, `Features`,
  `Features2`, `Features3`, `Footer`, `Header`, `Hero2`, `Note`, `Pricing`, `Stats`, `Steps2`, `Testimonials`
- UI: `ui/Form.astro`
- Blog template: `blog/Grid`, `GridItem`, `Headline`, `List`, `ListItem`, `Pagination`, `RelatedPosts`,
  `SinglePost`, `Tags`, `ToBlogLink`
- Common: `ApplyColorMode`, `ToggleTheme`, `ToggleMenu`, `SocialShare`, `SplitbeeAnalytics`, `Logo`, and most of
  `BasicScripts` (theme init, AstroWind menu, social-share). **Correction found in Phase 2:** the `intersect`
  scroll-in observer in `BasicScripts` _is_ used. The 6 kept widgets fade in on scroll at `md` and up. It's
  ported as `components/common/IntersectObserver.tsx` (`"use client"`), which re-runs after each route change.
- Layouts: `PageLayout`, `LandingLayout`, `MarkdownLayout`
- Config: `src/navigation.ts` (template demo menus), `vendor/integration` (the `astrowind:config` loader,
  replaced by a typed `src/config.ts`), `utils/blog.ts` (template blog helpers; the live blog reads the
  collection directly)
- Dark mode: the `dark` custom variant and all `dark:` utilities (the site is `light:only`)
- Unused assets in `src/assets/images/`: `app-store.png`, `google-play.png`, `hero-image.png`. These are kept
  in the safe-copy folder from step 7 and not deleted from history. Nothing in `public/` is touched.
- Deploy files: `wrangler.jsonc` and `public/_headers` stop being used on Vercel. They stay in the repo until
  cutover, so the running Cloudflare Worker build isn't broken (see 7, R6).

---

## 3. Integrations

### 3.1 Google Tag Manager and Consent Mode

Current order in `<head>` (verified in built HTML): charset → viewport → `<link rel=sitemap>` →
**consent default inline script** → **GTM inline loader** → favicons → … The GTM `<noscript>` iframe is
the first child of `<body>`.

Consent default values (port verbatim, including the `arguments` shim, which must not be "modernized"):

```js
gtag('consent', 'default', {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted',
  analytics_storage: 'granted',
});
```

Plan: render both as plain inline `<script dangerouslySetInnerHTML>` elements at the top of `<head>` in
`app/layout.tsx`, in the same order. This puts them in the server HTML before any Next.js chunk, which the
view-source check can confirm. `next/script beforeInteractive` also works, but Next decides where it injects
those, so the plain inline form gives a stricter guarantee of "consent before GTM". Container ID
`GTM-KGZJDL64` lives in `src/config.ts`. No GA4 tag is hard-coded.

### 3.2 FareHarbor booking links

There is **no FareHarbor embed script** (no `fareharbor.com/embeds/api/v1` or lightframe) anywhere in the
source or build. All booking is plain `<a href="https://fareharbor.com/embeds/book/powaytrailcompany/…"
target="_blank">` links. So the "don't change the embed script" rule has nothing to apply to. I will add
`data-track="book-now"` to every FareHarbor anchor and change nothing else.

Rendered FareHarbor anchors in today's build: **105 across 27 pages** (header 2, footer 1 on every page,
plus page bodies). Distinct URLs:

| Count | URL                                                                       |
| ----- | ------------------------------------------------------------------------- |
| 92    | `https://fareharbor.com/embeds/book/powaytrailcompany/items/`             |
| 6     | `…/items/659635/?full-items=yes&flow=no` (horseback-riding)               |
| 3     | `…/items/71809/?full-items=yes&flow=31089` (kids-camps)                   |
| 4     | `…/items/755487/calendar/2026/10/?flow=no&full-items=yes` (matcha-on-ice) |

Two of these are in Markdown post bodies (`first-guided-trail-ride.md`, `golden-hour-canyon-rides.md`). They
get the attribute through a custom MDX `a` component that adds `data-track` to any `fareharbor.com` href.
The Phase 4 check will assert the per-page count matches this baseline and that every one carries the
attribute. GTM-HANDOFF.md will list every link by page.

### 3.3 Contact form

`/contact/` posts to **web3forms** (`api.web3forms.com/submit`) from the browser. On success it pushes
`{ event: 'contact_form_submit' }` to the dataLayer. The access key is in the page markup, as web3forms
intends. Port this as a `"use client"` `ContactForm` with identical fields, messages, endpoint and dataLayer
event. No server action and no API route, so no SSR.

### 3.4 Sitemap

`@astrojs/sitemap` publishes `/sitemap-index.xml` (which points to `/sitemap-0.xml`) with 25 URLs. It
excludes `/events/matcha-on-ice/` and includes `/service-area/horse-boarding/`. The footer links to
`/sitemap-index.xml`, robots.txt references it, and `/sitemap` and `/sitemap/` 301 to it.

Next's `app/sitemap.ts` only produces `/sitemap.xml`. To keep every URL, I'll add two **statically rendered
route handlers** (`dynamic = 'force-static'`, built once at build time, no runtime server):

- `/sitemap-index.xml` → index pointing at `/sitemap-0.xml`
- `/sitemap-0.xml` → the URL list

I'll also add `app/sitemap.ts` (`/sitemap.xml`) with the same list, since it's what the brief asks for and a
common crawler guess. Change: drop `/service-area/horse-boarding/` from the sitemap, because it becomes a real
301 and redirects don't belong in sitemaps.

### 3.5 robots.txt

Today `public/robots.txt` is rewritten at build to:

```
User-agent: *
Disallow: /events/matcha-on-ice

Sitemap: https://www.sandiegotrailcompany.com/sitemap-index.xml
```

`app/robots.ts` reproduces this exactly. Next refuses to build when a `public/` file and an app route share a
path, so `public/robots.txt` must move out of `public/` (to the safe-copy folder). See Q4: this is the one
exception I need to the "keep public/ as it is" rule.

### 3.6 RSS

No RSS feed exists today (no `rss.xml` route; `/rss.xml` 404s in production). Nothing to replace.
`@astrojs/rss` is dropped.

### 3.7 Other head items

Google Fonts (see 7, R3), preconnects (`images.unsplash.com`, `fonts.googleapis.com`, `fonts.gstatic.com`),
the `<link rel="sitemap">`, favicons. Per-post extras (`article:*` meta, `og:video*`, BlogPosting JSON-LD)
are ported through `generateMetadata` (`openGraph.type: 'article'`, `publishedTime`, `videos`) plus an inline
JSON-LD script.

### 3.8 Redirects

`public/_redirects` has **64 rules = 32 legacy URLs × (bare + trailing-slash)**. Every pair is complete. The
brief estimated about 40 URLs; the exact number is 32. Add the meta-refresh page `/service-area/horse-boarding`
and that makes 33 URLs and 66 rules. All are ported to `redirects()` with `statusCode: 301` (not
`permanent: true`, which sends 308). Destinations are unchanged, including `/sitemap` → `/sitemap-index.xml`
and three → `/blog/first-guided-trail-ride/`.

Next.js keeps query strings on redirects by default (the incoming query is appended to the destination).
The redirect script asserts this for `gclid` and `utm_*`.

The single-hop requirement is the main technical risk. See R1.

### 3.9 Headers and caching

`public/_headers` only sets `Cache-Control: public, max-age=31536000, immutable` on `/_astro/*`. Next serves
`/_next/static/*` with that exact header already. I'll confirm it in Phase 4 with `curl -I` rather than
copying the rule. `public/images` and `public/videos` keep Vercel's default caching for `public/` files
(`public, max-age=0, must-revalidate` + ETag), the same revalidating behaviour they have on Cloudflare today.

---

## 4. Tracking approach: recommendation

**I recommend option (b): push a `page_view` dataLayer event on each client-side route change from a small
`"use client"` component, and skip the first render.**

Why not (a), the GTM History Change trigger:

- The App Router calls `history.replaceState` during hydration on the **first load** to store its own
  router state. GTM's History Change trigger listens to `replaceState` too, so it can fire on the initial
  page load. Together with the All Pages trigger, that produces exactly the duplicate first-load page view
  the brief forbids. Working around it needs GTM-side conditions (for example "old history state ≠ new"),
  which are brittle and live outside this repo.
- History Change also fires on hash changes (`/#section`), which aren't page views.
- An explicit event can carry clean, already-final values: `page_path`, `page_location` (with the query
  string), `page_title` read after Next has applied the new `<title>`.

How (b) works:

```tsx
// components/analytics/PageViewTracker.tsx ("use client"), mounted once in app/layout.tsx
// On mount: record the initial URL and push nothing (GTM's All Pages trigger covers the first load).
// On every later pathname/search change: wait one animation frame so document.title is updated, then
// window.dataLayer.push({ event: 'page_view', page_path, page_location, page_title }).
```

What has to change in GTM and GA4 (documented in GTM-HANDOFF.md; **I won't touch either**):

1. GTM: a Custom Event trigger `page_view`. The GA4 page-view tag (or a GA4 Event tag with event name
   `page_view` and the three parameters) fires on All Pages **plus** this trigger. Any Google Ads remarketing
   or Floodlight page-view tags get the same trigger.
2. GA4 admin: in the web data stream, Enhanced Measurement → Page views → **"Page changes based on browser
   history events" must be off**. Otherwise GA4 records its own history-based page view and you get doubles.
   This is a GA4 setting, not GTM, so I flag it separately.
3. Conversion Linker and Ads conversion tags: no change needed. `gclid` arrives on the landing page, which is
   always a full page load, so the All Pages trigger still sets the `_gcl_aw` cookie.

Fallback if anything goes wrong at cutover: switch internal links from `next/link` to plain `<a>` (one
component). Every navigation then becomes a full page load, exactly like the Astro site, and the GTM
container needs no new trigger. I'm not recommending this as the primary approach because it gives up Next's
prefetching, but it's a fast and safe rollback for tracking only.

---

## 5. Pages that need server features

**None.** Every route is static (SSG) at build time:

- All 21 content pages and the 4 posts (`generateStaticParams`, `dynamicParams = false`).
- `/sitemap-index.xml`, `/sitemap-0.xml`, `/sitemap.xml`, `/robots.txt` are static route or metadata handlers.
- Redirects are evaluated by Vercel's edge from the build manifest. No middleware or `proxy.ts` is planned.
- The contact form posts straight from the browser to web3forms, as today.

The Phase 4 build log will be checked for any route that isn't marked `○ (Static)` or `● (SSG)`.

---

## 6. Proposed file layout

All code lives under `src/` (Next supports `src/app`), so the `~/` import alias and the `src/components/…`
folders from the brief are unchanged. Blog posts stay where they are, at `src/data/post/`.

```
src/app/
  layout.tsx            root: <html lang="en">, consent + GTM, fonts, Header/Footer, skip link, PageViewTracker
  globals.css           Tailwind v4 (@import 'tailwindcss', @plugin typography, @theme tokens, utilities, :root vars)
  not-found.tsx
  page.tsx              /
  about/page.tsx … (one folder per route in 1.2)
  blog/page.tsx, blog/[slug]/page.tsx
  sitemap.ts, robots.ts, sitemap-index.xml/route.ts, sitemap-0.xml/route.ts
  favicon.ico, icon.svg, apple-icon.png
src/components/{sdtc,widgets,ui,common,blog,analytics}/
src/data/post/*.md|*.mdx  (unchanged; slugs = filenames)
src/lib/{legacyRedirects.ts, config.ts, posts.ts (frontmatter schema with zod, same fields), postMeta.ts, metadata.ts}
src/mdx-components.tsx
scripts/{check-routes.mjs, check-redirects.mjs, check-head.mjs, check-datalayer.mjs, screenshots.mjs, lighthouse.mjs}
public/                  unchanged (except robots.txt, Q4)
legacy/                  styles, assets and config kept from Astro until ported (see legacy/README.md)
next.config.ts           trailingSlash: true, skipTrailingSlashRedirect, redirects(), images.remotePatterns
```

Blog MDX: **`next-mdx-remote` (RSC `compileMDX`)**, not `@next/mdx`. Posts are content files with frontmatter
read at build time, and `@next/mdx` would require turning each post into a route file. Frontmatter is
validated with the same zod schema as `src/content.config.ts`: title, publishDate, updateDate, draft, excerpt,
image, video, category, tags, author, metadata. `video` is in the current schema too, so it's kept. The remark
reading-time plugin is used by nothing on the live pages and is dropped. The responsive-tables rehype plugin
is ported (no current post has a table, but it costs nothing).

---

## 7. Risks and open questions

### Risks

**R1: redirect single hop with `trailingSlash: true`. Confirmed in Phase 2, and resolved.** Next's built-in
trailing-slash redirect runs before `redirects()`, so on the first scaffold `/service-area/kids-camps`
answered `308 → /service-area/kids-camps/` and only then `301 → /ride-and-learn/kids-camps/`: two hops,
the first one a 308. Fix, all in `next.config.ts` (no `vercel.json`, so it's testable with `next start`):
`skipTrailingSlashRedirect: true` turns the built-in rule off, and the same two normalization rules
(Next's own patterns, same 308) are appended as the **last** entries of `redirects()`. Redirects are matched in
order, so every legacy URL in either form now gets exactly one 301, and ordinary pages still get the slash
added with a 308. The build manifest (`.next/routes-manifest.json`) shows the order: 66 legacy rules, then the
2 normalizers. Checked against `next start`, and it matches production today:

| Request                            | Production (Cloudflare)                     | Next.js scaffold                             |
| ---------------------------------- | ------------------------------------------- | -------------------------------------------- |
| `/service-area/kids-camps?gclid=X` | 301 → `/ride-and-learn/kids-camps/?gclid=X` | 301 → `/ride-and-learn/kids-camps/?gclid=X`  |
| `/about?gclid=X`                   | 308 → `/about/?gclid=X`                     | 308 → `/about/?gclid=X`                      |
| `/service-area/horse-boarding/`    | 200 (meta refresh)                          | 301 → `/ride-and-learn/horse-boarding/` (R2) |
| `/BingSiteAuth.xml/`               | 404                                         | 308 → `/BingSiteAuth.xml`                    |

`/_next/*` (static assets and the image optimizer) is excluded from the normalizers. The legacy rules are read
from `public/_redirects` at build time by `src/lib/legacyRedirects.ts`, which fails the build on any line it
doesn't understand, so the file stays the single source of truth.

**R2: `/service-area/horse-boarding/` changes from a 200 meta-refresh to a real 301.** That's better for
SEO, but it means the "every route returns 200" script must treat it as a redirect, not a page. I've put it in
the redirect list instead of the route list.

**R3: fonts. The site doesn't use Inter.** `@fontsource-variable/inter` is installed but unused. The site
loads **DM Sans** (body) and **Cormorant Garamond** (headings) from Google Fonts with a render-blocking
`<link>`. Plan: `next/font/google` for both (self-hosted, no render-blocking request, `display: swap`, same
weights and italics). Catch: next/font gives each family a hashed name, and the markup has **93 literal
font-family references such as `style="font-family:'Cormorant Garamond',serif"`**. I'll expose the fonts as CSS variables and rewrite
those inline declarations to `var(--font-cormorant)` and `var(--font-dm-sans)` during the port. The
screenshot diff will catch misses. Expect small sub-pixel text differences from font hinting and fallback
metrics. See Q3.

**R4: `next/image` versus visual parity.** The hand-written pages mostly use CSS `background-image` (37 uses)
and 4 raw `<img>` tags. Only the AstroWind widgets use the optimized `Image` component. Plan: those widgets
use `next/image`; raw `<img>` becomes `next/image` with explicit width and height where dimensions are known;
**CSS background images stay as they are** (turning them into `<Image fill>` changes the DOM and risks layout
shifts across 14 files). Videos stay native `<video>` (11 uses), same files and paths.

**R5: OG image URL changes.** Today's default share image is at a hashed `/_astro/default.CZ816Hke_Z20CwEO.jpg`
(1200×626 after Astro's processing, although config says 628). In Next it gets a new hashed path. Social
networks re-scrape on demand, so impact is low. I'll serve it at 1200×628 as configured.

**R6: two deploy targets during transition.** Pushing a new branch makes Cloudflare (Pages and the Worker
build) try to build `nextjs-rebuild` previews too. Those builds will fail once Astro is removed. That's
harmless to production, which builds `main`, but you'll see red preview builds in Cloudflare and GitHub
`check` runs. The workflow in `.github/workflows/actions.yaml` only runs on `main` push/PR, so it will run on
the final PR. I'll update it to Next's `build` + `lint` on the branch so the PR is green.

**R7: 404 behaviour.** Today the 404 page renders with `index, follow` and a canonical of `/404/`; Cloudflare
serves it with status 404 for misses. Next's `not-found.tsx` returns 404 and adds `noindex` automatically.
I'll drop the bogus canonical. This is an improvement, not a regression, but it differs in view-source.
_Done in Phase 3:_ no canonical or og:url, `noindex, follow`. Without explicit nulls the root layout's
homepage canonical would have applied to every 404.

**R8: header active state and client nav.** The Astro header computes `aria-current` and active colours on the
server per page. With client-side navigation the header persists across routes, so active state must come
from `usePathname()` in a client component, or the header re-renders per page. Visually identical; noted for
the component port.

**R9: `/landing/` double title suffix.** It renders "Our Services | San Diego Trail Company | San Diego Trail
Company" today because the page title already includes the suffix. I'll port it **unchanged** for parity
unless you want it fixed (Q5).

**R10: Lighthouse comparability.** Lighthouse in this container runs without network access to Google
(GTM, Fonts) unless the proxy allows it, and without Cloudflare's or Vercel's CDN. Local before/after numbers
are comparable to each other but not to production. Use the Vercel preview run as the real comparison.

**R11: Consent defaults are all `granted`** with no consent banner. I'm porting them exactly as asked. Flagging
it only because Google Ads EU/EEA traffic requires a real CMP; if you only target the US, no action.

**R12: ESLint 9, not 10.** The Astro site used ESLint 10. `eslint-config-next` 16.5's React, import and
jsx-a11y plugins only support ESLint up to 9, and forcing 10 makes `npm ci` fail on peer dependencies (Vercel
runs `npm ci`). So the site uses ESLint 9.39 with the Next.js recommended config plus the Astro site's own rules.

**R13: two Unsplash photos on `/landing/` are gone (pre-existing).** `photo-1553531580-652231e34e2c`
(Horseback Riding Lessons) and `photo-1628043689405-b07db35be6b4` (Kids Summer Camp) return 404 from Unsplash,
so both images are already broken on the live site. The port keeps the same URLs, so they stay broken. Fixing
means choosing replacement photos, which is a content change for you to approve.
_Fixed after Checkpoint 3, at the owner's request:_ both now use the ranch's own photos from `public/images/marketing/`
(`camp-obstacle-cones.jpg` for lessons, `camp-road-group.jpg` for the camp), with new alt text. This is the one
intended content difference from the Astro site on `/landing/`.

### Open questions (answered at Checkpoint 1)

- **Q1 (blog):** The blog is live today (5 URLs, in sitemap and nav, redirect target). Port it **live and
  unchanged** (my recommendation), or really disable it? Disabling would 404 those URLs and break 3 redirects
  unless I add redirects for them.
- **Q2 (tracking):** OK with approach (b), `page_view` dataLayer event plus `next/link`, and the GA4
  Enhanced Measurement setting it depends on?
- **Q3 (fonts):** OK to self-host DM Sans and Cormorant Garamond with `next/font/google` instead of Inter
  (which the site doesn't use)? The alternative is keeping the Google Fonts `<link>` as-is, which is
  pixel-identical but slower.
- **Q4 (`public/robots.txt`):** OK to move it out of `public/` so `app/robots.ts` can serve the same content?
  Otherwise I keep the static file, add the `Sitemap:` line to it, and skip `app/robots.ts`.
- **Q5:** Keep `/landing/`'s double title suffix for parity, or fix it?
- **Q6 (branch):** This cloud session was assigned a working branch `claude/festive-babbage-8svg1n`. Your brief
  says all work goes on `nextjs-rebuild`, so I'll use `nextjs-rebuild` (created from `main` in step 6) and won't
  push anything to the session branch. Tell me if you want otherwise.

---

## 8. Phase 3 notes

What the port found or did differently from the plan above.

**Redirects.** A second trap after R1: Next appends `(?:/)?` to every `source` pattern, so the add-slash
normalizer also matched `/about/` and redirected it to itself (`ERR_TOO_MANY_REDIRECTS`). The pattern now ends
with a `(?!/)` lookahead. `scripts/check-redirects.mjs` passes 132/132 against the full build (66 rules, each
with and without `?gclid=TEST123&utm_source=google&utm_medium=cpc`), and all 25 routes answer 200 with no
redirect.

**Head order.** React 19 hoists `<meta>`, `<title>` and `<link>` and places inline `<script>` elements after
them, so in the HTML the consent default and GTM loader come after the metadata tags, not right after the
viewport as in Astro. They are still the first scripts in `<head>`, consent before GTM, and run before any
Next.js chunk. `next/script` with `beforeInteractive` was rejected: in the App Router it defers inline code
to the client runtime.

**Contact form.** Same web3forms key as the live site (the access key is public by design). It can be
overridden with `NEXT_PUBLIC_WEB3FORMS_KEY`; no environment variable is needed for launch.

**Scoped `<style>` blocks** (ServiceCard carousel, matcha-on-ice palette, share bar, post body) moved to
`globals.css` with unchanged selectors. They are unlayered, so, as before, they win over Tailwind utilities.

**Images.** AstroWind's `Image` emitted the original `public/` files (and rewrote Unsplash URLs); the port uses
`next/image` with the same layout styles, so boxes are the same size and the files are resized and converted
to WebP/AVIF. The two matcha-on-ice photos (1 MB PNGs) and the blog featured images also go through
`next/image`. CSS background images are unchanged (R4).

**Blog.** Posts are untouched in `src/data/post`. A gray-matter + zod loader replaces the content collection
with the same schema. Bodies render through `next-mdx-remote` with the plugins Astro applied by default (GFM,
smartypants, heading ids); visible text matches the Astro build exactly. The MDX `import` lines point at
`.astro` components, so they are dropped at render time and the React versions are supplied instead.
Journal pages 2+ (`/blog/2/`…) share the `[slug]` segment with posts because Next allows one dynamic name per
level; with 4 posts there is only page 1 today. OG image tags now give each image's real size (Astro
reported 1200×626 for images it never resized).

**Sitemap.** `/sitemap-index.xml` is byte-identical to Astro's. `/sitemap-0.xml` lists Astro's 25 URLs except `/service-area/horse-boarding/` (now a 301), so 24, as planned. `/sitemap.xml` has the same list. Pages are listed in
`src/lib/sitemap.ts`; new pages must be added there.

**Verification during the port.** For every page: visible text, link targets, image alts and aria-labels
compared with the Astro build (identical on all 26 pages); title, description, canonical, robots, og:title,
og:type and JSON-LD compared (identical, except the OG image URL and the 404 changes above); FareHarbor links
per page (105, same as Astro, all tagged); full-page screenshots at 1440 and 390 px against the baseline
(same page heights everywhere; under 0.1% of pixels differ on all but one, from image resampling and sub-pixel
text; the most is 0.35% on the mobile shot of `/blog/rescue-rehab-retire-our-horses/`, the featured photo
resampled by `next/image`).

## 9. Phase 4 results

Run against `next start` on the final build with `npm run verify -- http://localhost:3000` (see
`scripts/README.md`).

| Check                                                     | Result                                                                                                                       |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `check-routes` (25 pages, 5 files, 404 probe)             | 32/32 pass; `/_next/static` served `immutable`                                                                               |
| `check-redirects` (one 301 hop, gclid/utm kept)           | 132/132 pass                                                                                                                 |
| `check-head` (GTM, consent, SEO tags, FareHarbor)         | 26/26 pages pass                                                                                                             |
| `check-datalayer` (/ → ride-and-learn → horseback → stay) | pass: consent first, one `page_view` per client-side navigation, correct path, location and title                            |
| Screenshots, 1440 and 390 px                              | 52/52 same height as the baseline; most ≤ 0.1% of pixels differ, the most 0.35% (rescue-rehab mobile, `next/image` resample) |
| `npm run check`, `npm run build`                          | pass (34 static pages)                                                                                                       |

**Lighthouse** (`scripts/lighthouse.mjs`, Lighthouse 13.8.0, median of 3, Google tag hosts blocked):

| Page                                | Form factor | Performance (Astro → Next) | Accessibility | Best practices | SEO       |
| ----------------------------------- | ----------- | -------------------------- | ------------- | -------------- | --------- |
| `/`                                 | mobile      | 91 → 100                   | 91 → 91       | 100 → 100      | 100 → 100 |
| `/`                                 | desktop     | 99 → 100                   | same          | same           | same      |
| `/ride-and-learn/horseback-riding/` | mobile      | 95 → 89                    | same          | same           | same      |
| `/ride-and-learn/horseback-riding/` | desktop     | 100 → 100                  | same          | same           | same      |

The mobile horseback-riding score is below the stored baseline. Run back to back in the same session
(interleaved, 3 runs each), the two builds score the same: Astro 90/90/90, Next 90/91/91. LCP is the hero
video on both (Astro about 3.2 s, Next about 3.17 s). The stored 95 came from a quieter run. The one real difference is about 190 ms of
Total Blocking Time from React hydration (about 70 KB of JavaScript Astro did not ship); Astro's TBT is 0.

**Font preloading.** `next/font` preloaded all four font files (155 KB, italics included) at high priority, which
competed with the hero video on mobile. Both fonts now use `preload: false`, as Astro had no preloads. This
raised the mobile horseback-riding score from 87 to 89 in the scripted runs.

**Test traffic that reached GA4 and Google Ads.** The first Lighthouse run passed its blocked hosts as one
comma-joined flag, which Lighthouse treats as a single pattern, so nothing was blocked. About 13 page views
from `localhost` reached GA4 (`G-9WKN8YVVT9`) and the Google Ads remarketing tag (`AW-11177572368`). These were
page views only; no conversions or bookings were sent. They can be excluded in GA4 with a hostname filter on
`localhost`. The script now passes one flag per host and fails if any Google tag request succeeds.

**npm audit.** 2 moderate findings in `postcss-selector-parser` through `@tailwindcss/typography`, which runs
only at build time; the only fix offered downgrades the plugin. Left as is.

## 10. Summary

- **Same site.** All 26 pages and the 404 have identical visible text, links, alt text and SEO tags (the
  intended exceptions are listed above). Screenshots at 1440 and 390 px match the Astro build in height
  everywhere, with at most 0.35% of pixels different.
- **Apex to www (decided after Checkpoint 3).** `sandiegotrailcompany.com` now 301s to `www`, which it didn't
  on the Astro site. The rules live in `next.config.ts` so each apex URL reaches its final page in one hop;
  `scripts/check-apex.mjs` covers 124 URLs. Requests for `/_next/*` on the apex are not redirected (Next
  serves those before redirects run), which nothing links to.
- **Every URL keeps working.** 25 pages answer 200, and 66 legacy rules redirect in a single 301 that keeps
  `gclid` and UTM parameters. The sitemaps, `robots.txt` and the Bing verification file are in place.
- **Tracking.** GTM, consent defaults and the `<noscript>` fallback are unchanged. A `page_view` event covers
  in-site navigation, and all 105 FareHarbor links carry `data-track="book-now"`. GTM and GA4 need the
  changes in GTM-HANDOFF.md before the cutover.
- **Speed.** Lighthouse performance is equal or better everywhere except mobile horseback-riding, which
  matches Astro when both are measured side by side but scores below the stored baseline (§9).
- **Open items for the owner:**
  - R11: consent banner, if EU traffic matters.
  - The post-launch cleanup listed in LAUNCH.md.
