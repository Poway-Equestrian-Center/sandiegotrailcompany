// View-source check: fetches the raw HTML of every page (no JavaScript runs) and checks
//   1. Google Tag Manager: the Consent Mode default script comes before the GTM loader, all four consent
//      types default to 'granted', GTM-KGZJDL64 loads exactly once, the <noscript> iframe is the first thing
//      in <body>, and no GA4 tag is hard-coded;
//   2. SEO tags against the Astro baseline (scripts/baseline/astro-pages.json): title, description,
//      canonical, robots, og:title, og:type and JSON-LD types;
//   3. FareHarbor links: the same URLs as the baseline, each with data-track="book-now".
// Usage: node scripts/check-head.mjs <baseUrl>
import { readFileSync } from 'node:fs';

import { baseUrlArg, GTM_ID, NOT_FOUND_PROBE, ROUTES } from './lib/routes.mjs';

const base = baseUrlArg('node scripts/check-head.mjs <baseUrl>');
const baseline = JSON.parse(readFileSync(new URL('./baseline/astro-pages.json', import.meta.url), 'utf8')).pages;

// Intended differences from the Astro build, by page and field (MIGRATION.md R7).
const ALLOWED = {
  404: {
    canonical: { expected: null, why: 'the bogus /404/ canonical was dropped' },
    robots: { expected: 'noindex', why: 'the 404 page is noindex' },
  },
};

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");

function parse(html) {
  const tags = [...html.matchAll(/<(?:meta|link)\b[^>]*>/g)].map((m) =>
    Object.fromEntries([...m[0].matchAll(/([\w:-]+)="([^"]*)"/g)].map((a) => [a[1], decode(a[2])]))
  );
  const find = (key, value, attr) => tags.find((t) => t[key] === value)?.[attr] ?? null;
  const title = html.match(/<title>([\s\S]*?)<\/title>/);
  const jsonLdTypes = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => {
      try {
        return JSON.parse(m[1])['@type'];
      } catch {
        return undefined;
      }
    })
    .filter(Boolean)
    .sort();
  const anchors = [...html.matchAll(/<a\b[^>]*href="(https?:\/\/(?:[a-z0-9-]+\.)*fareharbor\.com\/[^"]*)"[^>]*>/g)];
  return {
    title: title ? decode(title[1]) : null,
    description: find('name', 'description', 'content'),
    canonical: find('rel', 'canonical', 'href'),
    robots: find('name', 'robots', 'content'),
    ogTitle: find('property', 'og:title', 'content'),
    ogType: find('property', 'og:type', 'content'),
    jsonLdTypes,
    fareharbor: anchors.map((m) => decode(m[1])).sort(),
    untracked: anchors.filter((m) => !/\bdata-track="book-now"/.test(m[0])).length,
  };
}

function checkGtm(html) {
  const problems = [];
  const head = html.slice(0, html.indexOf('</head>'));
  const scripts = [...head.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)];
  const consentIdx = scripts.findIndex((m) => /gtag\(\s*['"]consent['"]\s*,\s*['"]default['"]/.test(m[1]));
  const gtmIdx = scripts.findIndex((m) => m[1].includes('googletagmanager.com/gtm.js'));
  if (consentIdx < 0) problems.push('no consent default script in <head>');
  if (gtmIdx < 0) problems.push('no GTM loader in <head>');
  if (consentIdx >= 0 && gtmIdx >= 0 && consentIdx > gtmIdx) problems.push('GTM loader comes before consent default');
  const firstTagManager = scripts.findIndex((m) => /googletagmanager/.test(m[0]));
  if (firstTagManager >= 0 && consentIdx >= 0 && firstTagManager < consentIdx)
    problems.push('a googletagmanager script comes before the consent default');
  if (consentIdx >= 0) {
    const body = scripts[consentIdx][1];
    for (const type of ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage']) {
      if (!new RegExp(`['"]?${type}['"]?\\s*:\\s*['"]granted['"]`).test(body))
        problems.push(`consent default: ${type} is not 'granted'`);
    }
  }
  // Count loaders in executable scripts only. Next.js also repeats the inline script's text, escaped, inside
  // its RSC payload (self.__next_f.push(...)); that copy is data and never runs.
  const loaders = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].filter(
    (m) => !m[1].startsWith('self.__next_f') && m[1].includes('googletagmanager.com/gtm.js')
  ).length;
  if (loaders !== 1) problems.push(`GTM loader runs ${loaders} times (expected 1)`);
  if (!html.includes(GTM_ID)) problems.push(`${GTM_ID} not found`);
  // Next.js opens <body> with an empty hidden placeholder (<div hidden><!--$--><!--/$--></div>); it holds no
  // content or script, so it is skipped.
  const afterBody = html
    .slice(html.search(/<body\b[^>]*>/))
    .replace(/^<body\b[^>]*>\s*/, '')
    .replace(/^<div hidden="">(?:<!--[^>]*-->)*<\/div>/, '');
  if (
    !/^<noscript><iframe\b[^>]*\bsrc="https:\/\/www\.googletagmanager\.com\/ns\.html\?id=GTM-KGZJDL64"/.test(afterBody)
  )
    problems.push('GTM <noscript> iframe is not the first element in <body>');
  if (/googletagmanager\.com\/gtag\/js\?id=G-|['"]config['"]\s*,\s*['"]G-[A-Z0-9]+/.test(html))
    problems.push('hard-coded GA4 tag found');
  return problems;
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let failures = 0;
let links = 0;

for (const route of [...ROUTES, NOT_FOUND_PROBE]) {
  const key = route === NOT_FOUND_PROBE ? '404' : route;
  const expectStatus = route === NOT_FOUND_PROBE ? 404 : 200;
  const res = await fetch(base + route, { redirect: 'manual' });
  const html = await res.text();
  const problems = [];
  if (res.status !== expectStatus) problems.push(`status ${res.status} (expected ${expectStatus})`);
  problems.push(...checkGtm(html));

  const got = parse(html);
  const want = baseline[key];
  if (!want) {
    // A page added after the Astro site: nothing to compare its SEO tags with.
    if (got.untracked) problems.push(`${got.untracked} FareHarbor link(s) without data-track="book-now"`);
    links += got.fareharbor.length;
    if (problems.length) {
      failures++;
      console.log(`FAIL ${route}`);
      for (const p of problems) console.log(`     ${p}`);
    } else console.log(`ok   ${route}  (no Astro baseline: GTM and booking links checked, SEO tags not compared)`);
    continue;
  }
  for (const field of ['title', 'description', 'canonical', 'robots', 'ogTitle', 'ogType']) {
    const allowed = ALLOWED[key]?.[field];
    const expected = allowed ? allowed.expected : want[field];
    if (!same(got[field], expected))
      problems.push(`${field}: got ${JSON.stringify(got[field])}, expected ${JSON.stringify(expected)}`);
  }
  for (const type of want.jsonLdTypes) if (!got.jsonLdTypes.includes(type)) problems.push(`JSON-LD ${type} missing`);
  if (!same(got.fareharbor, want.fareharbor))
    problems.push(`FareHarbor links differ: got ${got.fareharbor.length}, expected ${want.fareharbor.length}`);
  if (got.untracked) problems.push(`${got.untracked} FareHarbor link(s) without data-track="book-now"`);
  links += got.fareharbor.length;

  if (problems.length) {
    failures++;
    console.log(`FAIL ${route}`);
    for (const p of problems) console.log(`     ${p}`);
  } else {
    console.log(`ok   ${route}  (${got.fareharbor.length} booking links)`);
  }
}

console.log(`\n${ROUTES.length + 1 - failures}/${ROUTES.length + 1} pages passed; ${links} FareHarbor links checked.`);
for (const [page, fields] of Object.entries(ALLOWED))
  for (const [field, { why }] of Object.entries(fields)) console.log(`Allowed difference: ${page} ${field}: ${why}.`);
process.exit(failures ? 1 : 0);
