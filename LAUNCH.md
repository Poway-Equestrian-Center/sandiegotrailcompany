# Launch runbook: Next.js on Vercel

How to move www.sandiegotrailcompany.com from the Astro build on Cloudflare to the Next.js build on Vercel,
with Cloudflare kept for DNS only. Each step says who does it. Nothing here has been done yet: DNS, Vercel,
GitHub settings and GTM are untouched, and production still serves the Astro site from Cloudflare.

Related documents:

- [MIGRATION.md](./MIGRATION.md): what was ported, decisions, risks and verification results.
- [GTM-HANDOFF.md](./GTM-HANDOFF.md): the GTM and GA4 changes, step by step.
- [scripts/README.md](./scripts/README.md): the verification scripts used below.

## What production looks like today

Checked on 2026-12-14:

| URL                                     | Today                                                              |
| --------------------------------------- | ------------------------------------------------------------------ |
| `https://www.sandiegotrailcompany.com/` | 200, served through Cloudflare's proxy (Astro build)               |
| `https://sandiegotrailcompany.com/`     | 200: the apex serves the same pages; it does not redirect to `www` |
| `http://www.…`                          | 301 to `https://www.…` (Cloudflare)                                |
| `https://www.…/about`                   | 308 to `/about/` (Cloudflare trailing-slash handling)              |
| Canonical links                         | Always `https://www.sandiegotrailcompany.com/…`                    |

## Before you start

- **Vercel plan.** Vercel's Hobby plan is for non-commercial use only. A business site needs a **Pro** team.
- **Write down the current DNS records** for `www` and the apex (`@`) in Cloudflare: type, target, proxy
  status. These are your rollback.
- **Find which Cloudflare project holds the domain.** AGENTS.md describes two: the Pages project `sdtc`
  (serving production) and the Worker `sandiegotrailcompany` (migration target). If the domain is a
  _custom domain_ on either one, Cloudflare manages that DNS record and you must remove the custom domain there
  before you can point the record at Vercel.
- **Look for Cloudflare rules on the zone** (Redirect Rules, Page Rules, Transform Rules, Workers routes).
  They stop applying once the records are DNS-only. If one does something the site needs, tell me and I'll
  move it into `next.config.ts`.
- **Lower the TTL** of the `www` and apex records to 300 seconds a day ahead, so a rollback takes minutes.

## Step 1: Create the Vercel project (you)

1. In Vercel, **Add New → Project**, import `powayequestriancenter/sandiegotrailcompany`.
2. Settings Vercel should detect on its own. Leave them as detected:

   | Setting          | Value                                       |
   | ---------------- | ------------------------------------------- |
   | Framework preset | Next.js                                     |
   | Build command    | `npm run build` (default)                   |
   | Output directory | default (`.next`), **not** `dist`           |
   | Install command  | `npm ci` (default with `package-lock.json`) |
   | Node.js version  | 22.x (`engines` in `package.json`)          |
   | Root directory   | repository root                             |

3. **Environment variables: none are required.** The contact form uses the same web3forms key as the live site.
   `NEXT_PUBLIC_WEB3FORMS_KEY` can override it if you ever rotate the key.
4. **Production branch: `main`.** Until the pull request is merged, `main` still holds the Astro site, so
   the first production build on Vercel will fail or be wrong. That's harmless: no domain points at it yet.
5. The `nextjs-rebuild` branch gets a **preview deployment**. Use its URL for step 2.

## Step 2: Verify the preview deployment (me, or you with the scripts)

Vercel protects preview URLs with a login by default (Deployment Protection), so scripts get 401. Either
create a _Protection Bypass for Automation_ secret and give it to me in the environment's secret settings, or
switch protection off for previews while testing.

```bash
npm run verify -- https://<preview-url>
```

Expected: `check-routes`, `check-redirects`, `check-head` and `check-datalayer` all pass, as they did
locally. Then:

```bash
node scripts/lighthouse.mjs https://<preview-url>
```

Lighthouse is only directly comparable with numbers taken the same way. Real CDN numbers will differ from
the local ones in MIGRATION.md §9. Also check by hand on a phone:

- a FareHarbor "Book" button opens the booking flow
- the contact form sends, and the message arrives
- the main menu and mobile menu work
- a video hero plays

## Step 3: Prepare GTM and GA4 (container and property owner)

Follow [GTM-HANDOFF.md](./GTM-HANDOFF.md). Do this **before** the DNS switch. Every change is harmless on the
Astro site:

- The new `page_view` custom-event trigger only fires when the site pushes that event, which Astro never does.
- GA4's "page changes based on browser history events" setting does nothing on Astro, which never changes
  the URL without a page load.

Use GTM **Preview** with the Vercel preview URL to check the tags before publishing, as GTM-HANDOFF.md
"How to check before going live" describes. Then publish the container version.

## Step 4: Merge the pull request (you)

Open a pull request from `nextjs-rebuild` into `main` on GitHub, review it and merge it. On merge:

- **Vercel** builds `main` as production. Check that the build is green and the production URL
  (`<project>.vercel.app`) serves the site.
- **Cloudflare Pages and the Worker** also build `main`, and **both builds will fail**: they expect Astro's
  `dist/` folder. A failed build does not replace the live deployment, so production keeps serving the Astro
  site from Cloudflare until DNS moves. Ignore the red builds.

## Step 5: Add the domains in Vercel (you)

In the Vercel project, **Settings → Domains**:

1. Add `www.sandiegotrailcompany.com` and make it the primary domain.
2. Add `sandiegotrailcompany.com` and **connect it to the production deployment. Do not choose Vercel's
   "Redirect to another domain".** The site itself redirects the apex to `www` (rules at the top of
   `redirects()` in `next.config.ts`). Each apex URL goes to its final `www` page in a single 301 and keeps
   the query string, legacy URLs included. Vercel's domain redirect would run first and turn every apex
   legacy URL into two hops.
   - This changes one thing on purpose: today the apex serves a duplicate copy of every page with a 200.
     Every page's canonical already points at `www`, so redirecting the apex is what search engines expect.

Vercel then shows the DNS records each domain needs, usually:

- an `A` record for the apex
- a `CNAME` for `www`

Use the exact values Vercel shows; don't copy them from anywhere else.

## Step 6: Switch DNS in Cloudflare (you)

1. If the domain is a custom domain on the Cloudflare Pages project or Worker, remove it there first.
2. In the Cloudflare DNS tab, change the `www` and apex records to the values Vercel showed.
3. Set **Proxy status to DNS only (grey cloud)** on both. Vercel must terminate TLS itself to issue its
   certificates. A proxied (orange) record makes certificate checks fail and can cause redirect loops.
4. Wait for Vercel's Domains page to show both domains as **Valid Configuration** with a certificate issued.
   With a 300-second TTL this usually takes minutes.

Do not change anything else in Cloudflare: other records (email `MX`, `TXT` verification records) stay as they are.

## Step 7: Check production (me, or you with the scripts)

```bash
npm run verify -- https://www.sandiegotrailcompany.com
node scripts/check-apex.mjs https://sandiegotrailcompany.com
```

Plus these quick checks (`curl -sI` shows the status and `location` header):

| Request                                                                       | Expect                                                              |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `https://www.sandiegotrailcompany.com/`                                       | 200, `server: Vercel`                                               |
| `https://sandiegotrailcompany.com/?gclid=TEST123`                             | one 301 to `https://www.…/?gclid=TEST123`                           |
| `https://sandiegotrailcompany.com/service-area/kids-camps?gclid=TEST123`      | one 301 to `https://www.…/ride-and-learn/kids-camps/?gclid=TEST123` |
| `http://www.sandiegotrailcompany.com/`                                        | redirect to `https://www.…/`                                        |
| `https://www.sandiegotrailcompany.com/about`                                  | 308 to `/about/`                                                    |
| `https://www.sandiegotrailcompany.com/service-area/kids-camps/?gclid=TEST123` | one 301 to `/ride-and-learn/kids-camps/?gclid=TEST123`              |
| `https://www.sandiegotrailcompany.com/this-does-not-exist/`                   | 404 with the site's own 404 page                                    |

Tracking, in **Google Tag Assistant** on the live domain:

- First page load: consent default, then GTM, then the GA4 page view and the Ads tags.
- Click to another page: exactly one `page_view` event and one GA4 page view, with the new page path.
- Click a "Book" button: your booking-click trigger fires.

In **GA4 Realtime**, page views should appear with `www.sandiegotrailcompany.com` as hostname.

## Step 8: Watch for a week (you)

- **Google Ads:** conversions and remarketing audiences keep recording at the usual rate. Ads' "Final URL"
  checks don't flag any 404s.
- **GA4:** page views per session should look about the same as before. A big jump suggests double counting:
  for example, the history-events setting was left on.
- **Search Console:** the sitemap stays `https://www.sandiegotrailcompany.com/sitemap-index.xml`, so nothing
  needs resubmitting. Watch the Pages report for new 404s; any old URL that shows up gets a rule in
  `public/_redirects`.
- **Vercel:** the Usage tab for image optimization and bandwidth (the hero videos are large).

## Rollback

The Astro site stays deployed on Cloudflare throughout, and its source is at the git tag `astro-final`.

1. **Tracking-only problem** (double or missing page views): switch internal links from `next/link` to plain `<a>`
   in `src/components/common/Link.tsx`. Every navigation then becomes a full page load, as on Astro (see
   MIGRATION.md §4). Then deploy. No DNS change is needed.
2. **Anything worse:** in Cloudflare DNS, put back the records you wrote down before the switch: same targets,
   proxy on. Re-add the custom domain on the Pages project if you removed it. With a 300-second TTL, most
   visitors are back on Astro within minutes. Vercel keeps the Next.js deployment for another attempt.
3. **Reverting `main`** is only needed if Cloudflare must build again. Revert the merge commit through a
   pull request; never force-push `main`.

## After launch: cleanup (needs your approval, separately)

These files are still in the repo only so the Cloudflare builds don't change before cutover:

| File              | Why it can go                                                              |
| ----------------- | -------------------------------------------------------------------------- |
| `wrangler.jsonc`  | Cloudflare Worker config; Vercel doesn't read it                           |
| `public/_headers` | Cloudflare header rules for `/_astro/*`; Next sets the same caching itself |
| `legacy/`         | Astro files kept for reference while porting; all of them have been ported |

`public/_redirects` must **stay**: `next.config.ts` reads it to build the redirects.

After that:

1. Disconnect the Cloudflare Pages project and the Worker from the repo in the Cloudflare dashboard, one
   project at a time. **Don't** uninstall the Cloudflare GitHub App; AGENTS.md explains why.
2. Restore the TTLs you lowered.
