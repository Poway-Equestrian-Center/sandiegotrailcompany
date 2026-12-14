/**
 * Site configuration, ported from the Astro site's src/config.yaml (see legacy/astro/config.yaml).
 */
export const SITE = {
  name: 'San Diego Trail Company',
  url: 'https://www.sandiegotrailcompany.com',
  language: 'en',
  textDirection: 'ltr',
  googleSiteVerificationId: '',
} as const;

export const METADATA = {
  title: {
    default: 'San Diego Trail Company – Guided Trail Rides, Ranch Stays & Equine Programs in Poway, CA',
    template: '%s | San Diego Trail Company',
  },
  description:
    "Experience Southern California's backcountry with guided horseback trail rides, boutique ranch stays, kids camps, equine coaching, and horse rescue in Poway, CA. Book your adventure today.",
} as const;

export const ANALYTICS = {
  // Container ID from tagmanager.google.com. GA4 (G-9WKN8YVVT9) is managed as a tag inside this
  // container and is never hard-coded in the site.
  googleTagManagerId: 'GTM-KGZJDL64',
} as const;

/** FareHarbor booking flow used by most "Book" buttons. Links to fareharbor.com get data-track="book-now". */
export const BOOK_URL = 'https://fareharbor.com/embeds/book/powaytrailcompany/items/';
