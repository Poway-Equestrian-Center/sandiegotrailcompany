#!/usr/bin/env node
// Checks that the bare domain (sandiegotrailcompany.com) sends every request to its final www URL in ONE 301,
// with the query string (gclid, utm_*) kept:
//   - each page        apex/<page>/      -> www/<page>/
//   - each legacy URL  apex/<old path>   -> www/<new page>/   (straight to the new page, not via www/<old path>)
//   - missing slash    apex/about        -> www/about/
//   - files            apex/robots.txt   -> www/robots.txt
// and that each www target then answers 200 (one hop in total).
//
// Usage: node scripts/check-apex.mjs <baseUrl>
//   - against a local build (http://localhost:3000): requests carry `Host: sandiegotrailcompany.com`, and the
//     www targets are fetched from the same local server.
//   - against production after the cutover: node scripts/check-apex.mjs https://sandiegotrailcompany.com
//   - any other host (a Vercel preview): skipped, because a preview URL can't be asked to act as the apex.
import { readFileSync } from 'node:fs';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

import { FILES, ROUTES, baseUrlArg } from './lib/routes.mjs';

const WWW = 'https://www.sandiegotrailcompany.com';
const APEX = 'sandiegotrailcompany.com';
const TRACKING_QUERY = 'gclid=TEST123&utm_source=google&utm_medium=cpc';

const base = baseUrlArg('node scripts/check-apex.mjs <baseUrl>');
const baseHost = new URL(base).hostname;
const local = baseHost === 'localhost' || baseHost === '127.0.0.1';
if (!local && baseHost !== APEX) {
  console.log(
    `Skipped: ${baseHost} is neither a local build nor ${APEX}. Run this against production after the cutover.`
  );
  process.exit(0);
}

/** First response only (no redirect following): { status, location }. */
function head(url, hostHeader) {
  if (!hostHeader) {
    return fetch(url, { redirect: 'manual' }).then((r) => ({ status: r.status, location: r.headers.get('location') }));
  }
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const req = http.request(
      { hostname: u.hostname, port: u.port, path: u.pathname + u.search, method: 'GET', headers: { host: hostHeader } },
      (res) => {
        res.resume();
        resolve({ status: res.statusCode, location: res.headers.location ?? null });
      }
    );
    req.on('error', reject);
    req.end();
  });
}

const file = fileURLToPath(new URL('../public/_redirects', import.meta.url));
const legacy = readFileSync(file, 'utf8')
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'))
  .map((l) => l.split(/\s+/).slice(0, 2));

const cases = [
  ...ROUTES.map((p) => [p, p]),
  ...ROUTES.filter((p) => p !== '/').map((p) => [p.slice(0, -1), p]),
  ...legacy,
  ['/service-area/horse-boarding', '/ride-and-learn/horse-boarding/'],
  ...FILES.map((f) => [f, f]),
  ...FILES.map((f) => [`${f}/`, f]),
];

let failures = 0;
let checks = 0;
for (const [from, to] of cases) {
  for (const query of ['', TRACKING_QUERY]) {
    checks++;
    const q = query ? `?${query}` : '';
    const expected = `${WWW}${to}${q}`;
    const problems = [];
    const res = await head(`${base}${from}${q}`, local ? APEX : undefined);
    if (res.status !== 301) problems.push(`status ${res.status}, expected 301`);
    if (res.location !== expected) problems.push(`Location ${res.location}, expected ${expected}`);
    else {
      // The www target must answer 200 directly. Locally, ask the same server (as www) instead of production.
      const target = local ? `${base}${to}${q}` : expected;
      const final = await head(target, local ? 'www.sandiegotrailcompany.com' : undefined);
      if (final.status !== 200) problems.push(`www target answered ${final.status}, expected 200 (one hop)`);
    }
    if (problems.length) {
      failures++;
      console.log(`FAIL ${from}${q}\n     ${problems.join('\n     ')}`);
    } else {
      console.log(`ok   ${from}${q} -> ${res.location}`);
    }
  }
}
console.log(
  `\n${checks - failures}/${checks} passed (${cases.length} apex URLs, each with and without tracking parameters).`
);
process.exit(failures ? 1 : 0);
