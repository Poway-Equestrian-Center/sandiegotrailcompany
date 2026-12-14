#!/usr/bin/env node
// Checks every legacy redirect against a running site.
//
// For each rule in public/_redirects (plus the extra rules listed below), and for both the URL as
// written and with tracking parameters appended, it asserts:
//   1. the first response is a 301 (not 308, not 302),
//   2. Location points at the expected destination,
//   3. the query string (gclid, utm_*) is carried over unchanged,
//   4. the destination answers 200 directly, so the whole thing is one hop.
//
// Usage: node scripts/check-redirects.mjs <baseUrl>
//   e.g. node scripts/check-redirects.mjs http://localhost:3000
//        node scripts/check-redirects.mjs https://<preview>.vercel.app
// Exits 1 if any check fails.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const baseUrl = process.argv[2];
if (!baseUrl) {
  console.error('Usage: node scripts/check-redirects.mjs <baseUrl>');
  process.exit(2);
}

const TRACKING_QUERY = 'gclid=TEST123&utm_source=google&utm_medium=cpc';
// Not in public/_redirects: on the Astro site this was a meta-refresh page (src/pages/service-area/horse-boarding.astro).
const EXTRA = [
  ['/service-area/horse-boarding/', '/ride-and-learn/horse-boarding/'],
  ['/service-area/horse-boarding', '/ride-and-learn/horse-boarding/'],
];
// Rules in _redirects come in bare + trailing-slash pairs. If someone adds or removes one, this number
// has to change on purpose.
const EXPECTED_FILE_RULES = 64;

const file = fileURLToPath(new URL('../public/_redirects', import.meta.url));
const fileRules = readFileSync(file, 'utf8')
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'))
  .map((l) => l.split(/\s+/));
if (fileRules.length !== EXPECTED_FILE_RULES) {
  console.error(`Expected ${EXPECTED_FILE_RULES} rules in public/_redirects, found ${fileRules.length}.`);
  process.exit(1);
}
const rules = [...fileRules.map(([from, to]) => [from, to]), ...EXTRA];

const get = (url) => fetch(url, { redirect: 'manual', headers: { 'user-agent': 'sdtc-redirect-check' } });

let failures = 0;
let checks = 0;
for (const [from, to] of rules) {
  for (const query of ['', TRACKING_QUERY]) {
    checks++;
    const requested = new URL(from + (query ? `?${query}` : ''), baseUrl);
    const problems = [];
    const res = await get(requested);
    const location = res.headers.get('location');
    if (res.status !== 301) problems.push(`status ${res.status}, expected 301`);
    let target;
    if (!location) {
      problems.push('no Location header');
    } else {
      target = new URL(location, requested);
      if (target.pathname !== to) problems.push(`Location path ${target.pathname}, expected ${to}`);
      const want = new URLSearchParams(query);
      for (const [k, v] of want) {
        if (target.searchParams.get(k) !== v) problems.push(`query param ${k} lost or changed`);
      }
      if (!query && target.search) problems.push(`unexpected query ${target.search}`);
      const final = await get(target);
      if (final.status !== 200) {
        problems.push(
          `destination answered ${final.status}${final.headers.get('location') ? ` -> ${final.headers.get('location')}` : ''}, expected 200 (one hop)`
        );
      }
    }
    const label = `${from}${query ? '?' + query : ''}`;
    if (problems.length) {
      failures++;
      console.log(`FAIL ${label}\n     ${problems.join('\n     ')}`);
    } else {
      console.log(`ok   ${label} -> ${location}`);
    }
  }
}
console.log(
  `\n${checks - failures}/${checks} passed (${rules.length} rules, each with and without tracking parameters).`
);
process.exit(failures ? 1 : 0);
