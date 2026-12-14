// Lighthouse (performance, accessibility, best practices, SEO) for / and /ride-and-learn/horseback-riding/,
// mobile and desktop, median of 3 runs, compared with the Astro baseline (scripts/baseline/lighthouse-astro.json,
// measured the same way on the Astro build served locally). Google tag hosts are blocked.
// Runs Lighthouse 13.8.0 through npx, so it is not a project dependency, with Playwright's Chromium.
// Local numbers are only comparable with local numbers (MIGRATION.md R10).
// Usage: node scripts/lighthouse.mjs <baseUrl> [outJson] [runs=3]
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

import { baseUrlArg, TRACKING_HOST_PATTERN } from './lib/routes.mjs';

const require = createRequire(import.meta.url);
const base = baseUrlArg('node scripts/lighthouse.mjs <baseUrl> [outJson] [runs=3]');
const [, , , outJson, runsArg] = process.argv;
const RUNS = Number(runsArg || 3);
const PAGES = ['/', '/ride-and-learn/horseback-riding/'];
// The hosts in TRACKING_HOST_PATTERN (lib/routes.mjs), as Lighthouse URL patterns.
const BLOCK = [
  '*googletagmanager.com*',
  '*google-analytics.com*',
  '*analytics.google.com*',
  '*doubleclick.net*',
  '*googleadservices.com*',
  '*googlesyndication.com*',
  '*google.com/pagead*',
  '*google.com/ccm*',
  '*google.com/rmkt*',
];
const CHROME = process.env.CHROME_PATH || require('playwright').chromium.executablePath();
const CATEGORIES = {
  performance: 'performance',
  accessibility: 'accessibility',
  bestPractices: 'best-practices',
  seo: 'seo',
};
const baseline = JSON.parse(readFileSync(new URL('./baseline/lighthouse-astro.json', import.meta.url), 'utf8')).results;

const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

function runOnce(url, formFactor) {
  const args = [
    '--yes',
    'lighthouse@13.8.0',
    url,
    '--quiet',
    '--output=json',
    '--output-path=stdout',
    `--only-categories=${Object.values(CATEGORIES).join(',')}`,
    // One flag per pattern: a comma-joined value is read as a single pattern and blocks nothing.
    ...BLOCK.map((pattern) => `--blocked-url-patterns=${pattern}`),
    '--chrome-flags=--headless=new --no-sandbox',
    ...(formFactor === 'desktop' ? ['--preset=desktop'] : []),
  ];
  const lhr = JSON.parse(
    execFileSync('npx', args, { env: { ...process.env, CHROME_PATH: CHROME }, maxBuffer: 64 * 1024 * 1024 })
  );
  // Refuse to report a run in which a Google tag host was requested: the scores would include third-party
  // tags, and the hits would reach the live GA4 property and Google Ads.
  const leaked = (lhr.audits['network-requests'].details?.items || [])
    // Blocked requests are still listed, with statusCode -1 and nothing transferred.
    .filter((item) => item.statusCode > 0 && TRACKING_HOST_PATTERN.test(item.url))
    .map((item) => item.url);
  if (leaked.length) throw new Error(`Google tag requests were not blocked:\n${leaked.slice(0, 5).join('\n')}`);
  return {
    ...Object.fromEntries(Object.entries(CATEGORIES).map(([k, id]) => [k, Math.round(lhr.categories[id].score * 100)])),
    lcpMs: Math.round(lhr.audits['largest-contentful-paint'].numericValue),
    cls: Number(lhr.audits['cumulative-layout-shift'].numericValue.toFixed(3)),
    tbtMs: Math.round(lhr.audits['total-blocking-time'].numericValue),
  };
}

const results = {};
let failures = 0;
for (const formFactor of ['mobile', 'desktop']) {
  for (const path of PAGES) {
    const runs = Array.from({ length: RUNS }, () => runOnce(base + path, formFactor));
    const key = `${formFactor} ${path}`;
    const result = Object.fromEntries(Object.keys(runs[0]).map((k) => [k, median(runs.map((r) => r[k]))]));
    results[key] = result;
    const was = baseline[key];
    const worse = Object.keys(CATEGORIES).filter((k) => result[k] < was[k]);
    if (worse.length) failures++;
    const cells = Object.keys(CATEGORIES).map((k) => `${k} ${result[k]} (Astro ${was[k]})`);
    console.log(
      `${worse.length ? 'FAIL' : 'ok  '} ${key}: ${cells.join(', ')}; LCP ${result.lcpMs} ms (Astro ${was.lcpMs})`
    );
    console.log(`     performance per run: ${runs.map((r) => r.performance).join(', ')}`);
  }
}
if (outJson)
  writeFileSync(
    outJson,
    JSON.stringify({ baseUrl: base, runs: RUNS, date: new Date().toISOString(), results }, null, 2)
  );
console.log(
  failures
    ? `\n${failures} page/device combination(s) scored below the Astro baseline.`
    : '\nEvery score is at least the Astro baseline.'
);
process.exit(failures ? 1 : 0);
