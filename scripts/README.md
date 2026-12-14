# Verification scripts

Every script takes the site's base URL, so the same checks run against a local build, a Vercel preview or
production. They need Node 22 and the `playwright` dev dependency; on a fresh machine run
`npx playwright install chromium` once to download its browser. `compare-screenshots.py` also needs Python 3 + Pillow. Browser-based scripts block Google tag hosts, so test runs never
reach GA4 or Google Ads.

```bash
npm run build && npm start            # local production build on http://localhost:3000
npm run verify -- http://localhost:3000
```

| Script                   | Checks                                                                                                                                                                                                                                                                                                                                                   | Pass/fail |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `verify.mjs`             | Runs the five checks below and prints a summary.                                                                                                                                                                                                                                                                                                         | yes       |
| `check-routes.mjs`       | All 25 pages answer **200 directly** (no redirect); `robots.txt`, both sitemaps, `BingSiteAuth.xml` and `favicon.ico` answer 200; an unknown URL answers 404; `/_next/static` is cached `max-age=31536000, immutable`.                                                                                                                                   | yes       |
| `check-redirects.mjs`    | Every rule in `public/_redirects` plus `/service-area/horse-boarding`: a **single 301** to the right page, with `?gclid=TEST123&utm_source=google&utm_medium=cpc` kept, and the destination answers 200.                                                                                                                                                 | yes       |
| `check-apex.mjs`         | The bare domain `sandiegotrailcompany.com`: every page, legacy URL and file answers a **single 301** to its final `www` URL, query string kept, and the `www` target answers 200. Locally it sends `Host: sandiegotrailcompany.com`; on a Vercel preview it is skipped; after the cutover run it against `https://sandiegotrailcompany.com`.             | yes       |
| `check-head.mjs`         | View source: consent default before the GTM loader, consent values, GTM loads once, `<noscript>` iframe first in `<body>`, no hard-coded GA4; title, description, canonical, robots, `og:title`, `og:type`, JSON-LD and FareHarbor links compared with the Astro build (`baseline/astro-pages.json`); every FareHarbor link has `data-track="book-now"`. | yes       |
| `check-datalayer.mjs`    | In Chromium: `/` → `/ride-and-learn/` → `/ride-and-learn/horseback-riding/` → `/stay-and-celebrate/` by clicking the site's own links. No `page_view` on the first load; then one client-side navigation and exactly one `page_view` per click, with the right `page_path`, `page_location` and `page_title`.                                            | yes       |
| `lighthouse.mjs`         | Lighthouse 13.8.0 (via `npx`) on `/` and `/ride-and-learn/horseback-riding/`, mobile and desktop, median of 3, compared with `baseline/lighthouse-astro.json`. Compare like with like: the baseline was measured on the Astro build served locally.                                                                                                      | yes       |
| `screenshots.mjs`        | Full-page screenshots of every page and the 404 at 1440 px and 390 px.                                                                                                                                                                                                                                                                                   | —         |
| `compare-screenshots.py` | Side-by-side images (old, new, differences in red) and the share of changed pixels per page.                                                                                                                                                                                                                                                             | —         |

## Screenshots

The baseline images are not committed (they are large). Take them from the old site, then from the new one:

```bash
node scripts/screenshots.mjs https://www.sandiegotrailcompany.com /tmp/shots-before
node scripts/screenshots.mjs http://localhost:3000 /tmp/shots-after
python3 scripts/compare-screenshots.py /tmp/shots-before /tmp/shots-after /tmp/shots-compare
```

Look at the page heights (`baseline_h`, `candidate_h`) first: a different height means something moved.
Small `changed_pct` values come from image resampling and sub-pixel text rendering; open the side-by-side JPEG
in `/tmp/shots-compare/<viewport>/` to see what changed.

## Baselines

- `baseline/astro-pages.json`: each page's title, description, canonical, robots, `og:title`, `og:type`,
  JSON-LD types and FareHarbor link URLs, read from the final Astro build (tag `astro-final`).
- `baseline/lighthouse-astro.json`: Lighthouse scores of that build, measured with `lighthouse.mjs`'s settings.

Intended differences from the Astro build are listed in `check-head.mjs` (`ALLOWED`) and in MIGRATION.md.

After launch, the baseline is the record of what the site looked like at the switch, not a rule. When you
change a page's title, description or booking links on purpose, `check-head` will flag it. Update that page's
entry in `baseline/astro-pages.json` in the same commit. Pages added after the switch have no entry; for
those, `check-head` checks GTM and booking-link tagging only.
