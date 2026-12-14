import { ANALYTICS } from '~/lib/config';

/*
 * Consent Mode default + GTM loader, ported verbatim from the Astro site's ConsentDefault.astro and
 * GoogleTagManager.astro. Rendered as plain inline <script> tags at the top of <head> by the root layout,
 * consent first, so both run during HTML parsing, before GTM or any Next.js script loads.
 *
 * The gtag shim must push the Arguments object itself. Rest parameters push a plain Array, which
 * gtag.js/GTM does not unpack the same way. Do not "modernize" it.
 */
const CONSENT_DEFAULT = `window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}
gtag('consent', 'default', {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted',
  analytics_storage: 'granted',
});`;

const gtmLoader = (id: string) => `(function (w, d, s, l, i) {
  w[l] = w[l] || [];
  w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var f = d.getElementsByTagName(s)[0],
    j = d.createElement(s),
    dl = l != 'dataLayer' ? '&l=' + l : '';
  j.async = true;
  j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
  f.parentNode.insertBefore(j, f);
})(window, document, 'script', 'dataLayer', ${JSON.stringify(id)});`;

export function ConsentAndGtmHead() {
  const id = ANALYTICS.googleTagManagerId;
  return (
    <>
      <script id="consent-default" dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT }} />
      {id && <script id="gtm-init" dangerouslySetInnerHTML={{ __html: gtmLoader(id) }} />}
    </>
  );
}

export function GtmNoscript() {
  const id = ANALYTICS.googleTagManagerId;
  if (!id) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${id}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
