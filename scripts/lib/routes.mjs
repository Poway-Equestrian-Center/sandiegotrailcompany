// Every page route on the site (trailing slash). Shared by the verification scripts.
// /service-area/horse-boarding/ is not here: it is a 301 now (checked by check-redirects.mjs).
export const ROUTES = [
  '/',
  '/about/',
  '/contact/',
  '/contact/privacy-policy/',
  '/contact/terms-of-service/',
  '/shop/',
  '/give-and-support/',
  '/landing/',
  '/events/matcha-on-ice/',
  '/ride-and-learn/',
  '/ride-and-learn/horseback-riding/',
  '/ride-and-learn/horse-boarding/',
  '/ride-and-learn/kids-camps/',
  '/ride-and-learn/train-with-us/',
  '/ride-and-learn/equus-coaching/',
  '/stay-and-celebrate/',
  '/stay-and-celebrate/kids-birthday-party/',
  '/stay-and-celebrate/corporate-retreats/',
  '/stay-and-celebrate/ranch-experience/',
  '/stay-and-celebrate/san-diego-family-trip/',
  '/blog/',
  '/blog/first-guided-trail-ride/',
  '/blog/golden-hour-canyon-rides/',
  '/blog/rescue-rehab-retire-our-horses/',
  '/blog/rowdy-moms-two-year-anniversary-ranch-celebration/',
];

// A URL that must render the site's 404 page with status 404.
export const NOT_FOUND_PROBE = '/this-trail-does-not-exist/';

// Files that must keep answering 200 at the same path.
export const FILES = ['/robots.txt', '/sitemap-index.xml', '/sitemap-0.xml', '/BingSiteAuth.xml', '/favicon.ico'];

// Google tag hosts are blocked in every browser-based check so test traffic never reaches the live
// GA4 property or Google Ads.
export const TRACKING_HOST_PATTERN =
  /(googletagmanager\.com|google-analytics\.com|analytics\.google\.com|doubleclick\.net|googleadservices\.com|googlesyndication\.com|google\.com\/(pagead|ccm|rmkt))/;

export const GTM_ID = 'GTM-KGZJDL64';

/** Base URL from argv[2], without a trailing slash. Exits with usage text when missing. */
export function baseUrlArg(usage) {
  const base = process.argv[2];
  if (!base || !/^https?:\/\//.test(base)) {
    console.error(`Usage: ${usage}`);
    process.exit(2);
  }
  return base.replace(/\/$/, '');
}
