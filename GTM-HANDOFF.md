# GTM handoff: Next.js site

What the Next.js site sends to Google Tag Manager, and what has to change in GTM and GA4 before the cutover.
**Nothing here has been changed in GTM or GA4.** The container (`GTM-KGZJDL64`) and the GA4 property are
untouched; these are the steps for whoever manages them.

## What stays exactly the same

- **Container and load order.** Every page loads `GTM-KGZJDL64` from an inline script in `<head>`, with the
  Consent Mode default directly before it, and the `<noscript>` iframe as the first element of `<body>`. The
  consent defaults are unchanged: `ad_storage`, `ad_user_data`, `ad_personalization` and `analytics_storage`
  all `granted`.
- **The first page of every visit is a full page load.** GTM's built-in _All Pages_ / _Initialization_
  triggers fire on it exactly as today, so tags on those triggers (GA4 config, Conversion Linker, Ads
  remarketing) keep working on landing pages.
- **`gclid` and UTM parameters survive.** Landing pages keep their query string. Every old URL that
  redirects (66 rules) is a single 301 that carries the query string to the new URL, checked by
  `scripts/check-redirects.mjs`.
- **Booking link URLs.** All 105 FareHarbor links have the same `href` and `target` as the Astro site (list
  below). A trigger that matches on _Click URL_ containing `fareharbor.com` keeps working.
- **No GA4 tag is hard-coded in the site.** GA4 runs only through GTM.
- **Contact form event.** A successful contact-form submission still pushes
  `{ event: 'contact_form_submit' }`, the same as today.

## What is new

### 1. `page_view` event on in-site navigation

Internal links now navigate without a full page reload (Next.js client-side navigation). GTM's _All Pages_
trigger does **not** fire on those, so the site pushes its own event after each one:

```js
window.dataLayer.push({
  event: 'page_view',
  page_path: '/ride-and-learn/horseback-riding/', // pathname
  page_location: 'https://www.sandiegotrailcompany.com/ride-and-learn/horseback-riding/?utm_source=…', // full URL incl. query
  page_title: 'Horseback Riding in San Diego – Guided Trail Rides & Lessons in Poway, CA', // the new page's <title>
});
```

- It is **not** pushed on the first page of a visit (that one is covered by All Pages), so there is no double
  count on landing.
- It is pushed once per navigation, after the new page's title is in place.
- Code: `src/components/analytics/PageViewTracker.tsx`.

### 2. `data-track="book-now"` on every FareHarbor link

Every link to `fareharbor.com` has the attribute `data-track="book-now"`, including links inside blog
posts. This gives GTM one stable selector for booking clicks that does not depend on link text or page
layout. Code: `src/components/common/Link.tsx` (all site links go through it).

## Changes to make in GTM (by the container owner)

1. **Trigger: `CE - page_view`.** Type _Custom Event_, event name `page_view`, fires on all custom events.
2. **GA4 page views.** Make the GA4 page view fire on **All Pages + `CE - page_view`**. Two common setups:
   - _Google tag (GA4 config) sends the page view:_ keep it on Initialization/All Pages for the first load,
     and add a **GA4 Event** tag, event name `page_view`, firing on `CE - page_view`, with event parameters
     `page_location` = `{{DLV - page_location}}`, `page_title` = `{{DLV - page_title}}` (create the two
     Data Layer Variables; `page_path` is optional, GA4 derives it from `page_location`).
   - _Page view sent by a separate GA4 Event tag:_ add `CE - page_view` as a second firing trigger, with the
     same parameters.
3. **Other page-view tags.** Any tag that should count a page view (Google Ads remarketing, Meta pixel
   PageView, Floodlight, etc.) gets `CE - page_view` added next to its All Pages trigger.
4. **Booking clicks (recommended).** Trigger _Click – Just Links_, fires on _Some Link Clicks_ where
   **Click Element** _matches CSS selector_ `a[data-track="book-now"], a[data-track="book-now"] *`. Use it for
   the GA4 booking event and any Google Ads conversion on booking clicks. If the existing trigger matches on
   Click URL `fareharbor.com`, it still works; the new selector is just sturdier. Most booking links open
   FareHarbor in a new tab; the two inside blog post text open in the same tab, so if a tag must finish before
   the page unloads, turn on _Wait for Tags_ for this trigger.
5. **Do not use a History Change trigger** for page views. Next.js calls `history.replaceState` during the
   first load, so a History Change trigger fires on landing too and double counts.

## Change to make in GA4 (by the property owner)

In **Admin → Data streams → (web stream) → Enhanced measurement → Page views → Show advanced settings**,
turn **off** _"Page changes based on browser history events"_. Leave _Page views_ itself on.

Why: with that option on, GA4 records its own page view on every client-side navigation, and the
`page_view` event above would double it. This was approved at Checkpoint 1 as part of approach (b).

## How to check before going live

On the Vercel preview URL, with **GTM Preview (Tag Assistant)** connected:

1. Open `/`. Expect one _Container Loaded_ / _Window Loaded_ and the GA4 page view firing once. No
   `page_view` custom event.
2. Click **Ride & Learn** in the menu, then **Horseback Riding**, then **Stay & Celebrate**. Each click
   should show exactly one `page_view` custom event, with the page view tag firing once, and `page_title`
   matching the new page.
3. Click any **Book Your Ride** button. The booking trigger should fire, and FareHarbor opens in a new tab.
4. Open `/service-area/kids-camps?gclid=TEST123&utm_source=google&utm_medium=cpc`. It should land on
   `/ride-and-learn/kids-camps/?gclid=TEST123&utm_source=google&utm_medium=cpc` in one redirect, and the
   Conversion Linker should fire.
5. In GA4 **DebugView**, the same walk should show one `page_view` per page.

`scripts/check-datalayer.mjs` (Phase 4) runs steps 1 and 2 automatically against any base URL by reading
`window.dataLayer`.

## Booking link inventory

105 FareHarbor links on 26 pages, every one with `data-track="book-now"`. In the table, `…` stands for
`https://fareharbor.com/embeds/book/powaytrailcompany`. _Where_ is the page region: the site header (desktop
and mobile buttons), the page body, or the footer. All open in a new tab except the two links written in the text of
`/blog/first-guided-trail-ride/` and `/blog/golden-hour-canyon-rides/`, which open in the same tab (as they do
today).

| Count | URL                                                       |
| ----- | --------------------------------------------------------- |
| 92    | `…/items/`                                                |
| 6     | `…/items/659635/?full-items=yes&flow=no`                  |
| 4     | `…/items/755487/calendar/2026/10/?flow=no&full-items=yes` |
| 3     | `…/items/71809/?full-items=yes&flow=31089`                |

### By page

#### `404 page`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/about/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| page   | Book Your Ride | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/blog/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/blog/first-guided-trail-ride/`

| Where  | Link text         | URL        |
| ------ | ----------------- | ---------- |
| header | Book Your Ride    | `…/items/` |
| header | Book              | `…/items/` |
| page   | Book a trail ride | `…/items/` |
| footer | Book Your Ride    | `…/items/` |

#### `/blog/golden-hour-canyon-rides/`

| Where  | Link text             | URL        |
| ------ | --------------------- | ---------- |
| header | Book Your Ride        | `…/items/` |
| header | Book                  | `…/items/` |
| page   | Reserve a sunset ride | `…/items/` |
| footer | Book Your Ride        | `…/items/` |

#### `/blog/rescue-rehab-retire-our-horses/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/blog/rowdy-moms-two-year-anniversary-ranch-celebration/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/contact/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/contact/privacy-policy/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/contact/terms-of-service/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/events/matcha-on-ice/`

| Where  | Link text         | URL                                                       |
| ------ | ----------------- | --------------------------------------------------------- |
| header | Book Your Ride    | `…/items/`                                                |
| header | Book              | `…/items/`                                                |
| page   | Reserve Your Ride | `…/items/755487/calendar/2026/10/?flow=no&full-items=yes` |
| page   | Book Now          | `…/items/755487/calendar/2026/10/?flow=no&full-items=yes` |
| page   | Select Time       | `…/items/755487/calendar/2026/10/?flow=no&full-items=yes` |
| page   | Reserve Your Ride | `…/items/755487/calendar/2026/10/?flow=no&full-items=yes` |
| footer | Book Your Ride    | `…/items/`                                                |

#### `/give-and-support/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/`

| Where  | Link text               | URL        |
| ------ | ----------------------- | ---------- |
| header | Book Your Ride          | `…/items/` |
| header | Book                    | `…/items/` |
| page   | Reserve Your Experience | `…/items/` |
| page   | Book a Trail Ride       | `…/items/` |
| footer | Book Your Ride          | `…/items/` |

#### `/landing/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| page   | Book Now       | `…/items/` |
| page   | Book a Party   | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/ride-and-learn/`

| Where  | Link text          | URL        |
| ------ | ------------------ | ---------- |
| header | Book Your Ride     | `…/items/` |
| header | Book               | `…/items/` |
| page   | Book an Experience | `…/items/` |
| footer | Book Your Ride     | `…/items/` |

#### `/ride-and-learn/equus-coaching/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/ride-and-learn/horse-boarding/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/ride-and-learn/horseback-riding/`

| Where  | Link text      | URL                                      |
| ------ | -------------- | ---------------------------------------- |
| header | Book Your Ride | `…/items/`                               |
| header | Book           | `…/items/`                               |
| page   | Book a Ride    | `…/items/659635/?full-items=yes&flow=no` |
| page   | Book a Ride    | `…/items/659635/?full-items=yes&flow=no` |
| page   | Book a Ride    | `…/items/659635/?full-items=yes&flow=no` |
| page   | Book a Ride    | `…/items/659635/?full-items=yes&flow=no` |
| page   | Book a Ride    | `…/items/659635/?full-items=yes&flow=no` |
| page   | Book a Ride    | `…/items/659635/?full-items=yes&flow=no` |
| footer | Book Your Ride | `…/items/`                               |

#### `/ride-and-learn/kids-camps/`

| Where  | Link text      | URL                                        |
| ------ | -------------- | ------------------------------------------ |
| header | Book Your Ride | `…/items/`                                 |
| header | Book           | `…/items/`                                 |
| page   | Book a Camp    | `…/items/71809/?full-items=yes&flow=31089` |
| page   | Book Camp      | `…/items/71809/?full-items=yes&flow=31089` |
| page   | Book a Camp    | `…/items/71809/?full-items=yes&flow=31089` |
| footer | Book Your Ride | `…/items/`                                 |

#### `/ride-and-learn/train-with-us/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/shop/`

| Where  | Link text              | URL        |
| ------ | ---------------------- | ---------- |
| header | Book Your Ride         | `…/items/` |
| header | Book                   | `…/items/` |
| page   | Buy a Gift Certificate | `…/items/` |
| page   | Buy a Gift Certificate | `…/items/` |
| footer | Book Your Ride         | `…/items/` |

#### `/stay-and-celebrate/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/stay-and-celebrate/corporate-retreats/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/stay-and-celebrate/kids-birthday-party/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/stay-and-celebrate/ranch-experience/`

| Where  | Link text      | URL        |
| ------ | -------------- | ---------- |
| header | Book Your Ride | `…/items/` |
| header | Book           | `…/items/` |
| page   | Book Your Stay | `…/items/` |
| page   | Book Your Stay | `…/items/` |
| footer | Book Your Ride | `…/items/` |

#### `/stay-and-celebrate/san-diego-family-trip/`

| Where  | Link text          | URL        |
| ------ | ------------------ | ---------- |
| header | Book Your Ride     | `…/items/` |
| header | Book               | `…/items/` |
| page   | Book a Family Ride | `…/items/` |
| page   | Book a Family Ride | `…/items/` |
| footer | Book Your Ride     | `…/items/` |
