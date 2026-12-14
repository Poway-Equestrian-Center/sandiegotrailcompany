// Every page answers 200 directly (no redirect), the files that must keep their paths answer 200, an unknown
// URL answers 404, and Next.js build assets are served with immutable caching.
// Redirects are checked separately by check-redirects.mjs.
// Usage: node scripts/check-routes.mjs <baseUrl>
import { baseUrlArg, FILES, NOT_FOUND_PROBE, ROUTES } from './lib/routes.mjs';

const base = baseUrlArg('node scripts/check-routes.mjs <baseUrl>');
let failures = 0;
const report = (ok, label, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? `  ${detail}` : ''}`);
};

const head = (path) => fetch(base + path, { redirect: 'manual' });

for (const path of [...ROUTES, ...FILES]) {
  const res = await head(path);
  const location = res.headers.get('location');
  report(res.status === 200, path, res.status === 200 ? '' : `${res.status}${location ? ` -> ${location}` : ''}`);
}

const missing = await head(NOT_FOUND_PROBE);
report(missing.status === 404, `${NOT_FOUND_PROBE} is a 404`, missing.status === 404 ? '' : `got ${missing.status}`);

// One JS chunk referenced by the home page must be cached for a year and marked immutable.
const home = await (await head('/')).text();
const chunk = home.match(/\/_next\/static\/[^"']+\.js/)?.[0];
if (!chunk) report(false, '/_next/static caching', 'no /_next/static script found on /');
else {
  const cache = (await head(chunk)).headers.get('cache-control') || '';
  report(/max-age=31536000/.test(cache) && /immutable/.test(cache), '/_next/static caching', `Cache-Control: ${cache}`);
}

const total = ROUTES.length + FILES.length + 2;
console.log(`\n${total - failures}/${total} checks passed.`);
process.exit(failures ? 1 : 0);
