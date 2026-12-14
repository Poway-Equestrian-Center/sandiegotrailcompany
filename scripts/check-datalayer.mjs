// dataLayer check in a real browser, following the site's own links:
//   /  ->  /ride-and-learn/  ->  /ride-and-learn/horseback-riding/  ->  /stay-and-celebrate/
// Expects: the consent default and gtm.js start event on the first load and no page_view event then (GTM's
// All Pages trigger covers it); after each click, a client-side navigation (no full reload) and exactly one
// page_view event whose page_path, page_location and page_title match the new page.
// Google tag hosts are blocked, so nothing reaches GA4 or Google Ads.
// Usage: node scripts/check-datalayer.mjs <baseUrl>
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

import { baseUrlArg, TRACKING_HOST_PATTERN } from './lib/routes.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const base = baseUrlArg('node scripts/check-datalayer.mjs <baseUrl>');
const baseline = JSON.parse(readFileSync(new URL('./baseline/astro-pages.json', import.meta.url), 'utf8')).pages;

// Each step clicks the first visible link to `to` inside `within`.
const STEPS = [
  { to: '/ride-and-learn/', within: '#site-nav', how: 'main menu' },
  { to: '/ride-and-learn/horseback-riding/', within: 'main', how: 'link in the page' },
  { to: '/stay-and-celebrate/', within: '#site-nav', how: 'main menu' },
];

let failures = 0;
const check = (ok, label, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? `  ${detail}` : ''}`);
};

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await context.route(TRACKING_HOST_PATTERN, (route) => route.abort());
const page = await context.newPage();

const dataLayer = () =>
  page.evaluate(() =>
    (window.dataLayer || []).map((e) =>
      Object.prototype.toString.call(e) === '[object Arguments]' ? { arguments: Array.from(e) } : e
    )
  );
const pageViews = async () => (await dataLayer()).filter((e) => e.event === 'page_view');

await page.goto(base + '/', { waitUntil: 'load' });
await page.waitForTimeout(1500);
await page.evaluate(() => (window.__dataLayerCheck = true)); // gone after a full page load

const first = await dataLayer();
const consent = first.findIndex((e) => e.arguments?.[0] === 'consent' && e.arguments?.[1] === 'default');
const gtmStart = first.findIndex((e) => e.event === 'gtm.js');
check(consent === 0, 'first load: consent default is the first dataLayer entry', `index ${consent}`);
check(gtmStart > consent, 'first load: gtm.js start event after the consent default', `index ${gtmStart}`);
const consentValues = consent >= 0 ? first[consent].arguments[2] : {};
check(
  ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage'].every(
    (k) => consentValues[k] === 'granted'
  ),
  'first load: all four consent types default to granted'
);
check((await pageViews()).length === 0, 'first load: no page_view event (All Pages covers it)');

for (const step of STEPS) {
  const before = (await pageViews()).length;
  const link = page.locator(`${step.within} a[href="${step.to}"]:visible`).first();
  await link.click();
  await page.waitForURL(base + step.to);
  // Wait for the event, then a little longer to catch duplicates.
  await page
    .waitForFunction((n) => (window.dataLayer || []).filter((e) => e.event === 'page_view').length > n, before, {
      timeout: 5000,
    })
    .catch(() => {});
  await page.waitForTimeout(1000);

  const label = `${step.how} -> ${step.to}`;
  const clientSide = await page.evaluate(() => window.__dataLayerCheck === true);
  check(clientSide, `${label}: client-side navigation (no full reload)`);
  const events = (await pageViews()).slice(before);
  check(events.length === 1, `${label}: exactly one page_view`, `got ${events.length}`);
  const ev = events[0] || {};
  const { href, title } = await page.evaluate(() => ({ href: location.href, title: document.title }));
  check(ev.page_path === step.to, `${label}: page_path`, JSON.stringify(ev.page_path));
  check(ev.page_location === href, `${label}: page_location is the full URL`, JSON.stringify(ev.page_location));
  check(ev.page_title === title, `${label}: page_title is the new page's title`, JSON.stringify(ev.page_title));
  check(title === baseline[step.to].title, `${label}: document.title matches the Astro site`, JSON.stringify(title));
}

await browser.close();
console.log(failures ? `\n${failures} check(s) failed.` : '\nAll dataLayer checks passed.');
process.exit(failures ? 1 : 0);
