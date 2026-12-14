import type { NextConfig } from 'next';

import { SITE } from './src/lib/config';
import { loadLegacyRedirects } from './src/lib/legacyRedirects';

/**
 * The trailing-slash normalization Next.js applies when trailingSlash is true (same patterns and the
 * same 308 status), restated as ordinary redirect rules so they run after the legacy rules.
 * - paths without a file extension gain a trailing slash: /about -> /about/
 * - file paths lose one: /sitemap-index.xml/ -> /sitemap-index.xml
 * /_next/* (assets, the image optimizer) and /.well-known/* are left alone.
 */
const TRAILING_SLASH_REDIRECTS = [
  {
    source: '/:file((?!\\.well-known(?:/.*)?)(?!_next(?:/.*)?)(?:[^/]+/)*[^/]+\\.\\w+)/',
    destination: '/:file',
    permanent: true,
  },
  {
    // (?!/) is essential: Next appends an optional trailing slash to every source pattern, so without it
    // this rule would also match /about/ and redirect it to itself in a loop.
    source: '/:notfile((?!\\.well-known(?:/.*)?)(?!_next(?:/.*)?)(?:[^/]+/)*[^/\\.]+(?!/))',
    destination: '/:notfile/',
    permanent: true,
  },
];

/**
 * The bare domain (sandiegotrailcompany.com) redirects to www, where every canonical points. These rules
 * run FIRST and send each request to its final www URL in a single 301:
 * - a legacy URL goes straight to its new page on www (not to the old path on www, which would be a 2nd hop)
 * - a path missing its trailing slash gains it in the same hop
 * - everything else keeps its path
 * Query strings (gclid, utm_*) are carried over by Next. Add the apex in Vercel as a plain domain, WITHOUT
 * Vercel's own domain redirect: that one runs before these rules and would add a hop to legacy URLs.
 */
const APEX_HOST = [
  { type: 'host' as const, value: new URL(SITE.url).hostname.replace(/^www\./, '').replace(/\./g, '\\.') },
];
const WWW = SITE.url;

function apexRedirects() {
  const legacy = loadLegacyRedirects().map(({ source, destination }) => ({
    source,
    has: APEX_HOST,
    destination: `${WWW}${destination}`,
    statusCode: 301 as const,
  }));
  const slashes = TRAILING_SLASH_REDIRECTS.map(({ source, destination }) => ({
    source,
    has: APEX_HOST,
    destination: `${WWW}${destination}`,
    statusCode: 301 as const,
  }));
  return [
    ...legacy,
    ...slashes,
    { source: '/', has: APEX_HOST, destination: `${WWW}/`, statusCode: 301 as const },
    { source: '/:path+/', has: APEX_HOST, destination: `${WWW}/:path+/`, statusCode: 301 as const },
    { source: '/:path+', has: APEX_HOST, destination: `${WWW}/:path+`, statusCode: 301 as const },
  ];
}

const nextConfig: NextConfig = {
  // Every URL on the site ends in a slash, as it did on the Astro site.
  trailingSlash: true,

  // Static generation for every page. Do NOT set output: 'export': it disables redirects() and image
  // optimization, both of which this site relies on.

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.pixabay.com' },
    ],
  },

  // Next's built-in trailing-slash redirect runs BEFORE redirects(), so a bare legacy URL such as
  // /service-area/kids-camps took two hops: a 308 to add the slash, then the 301. It is switched off here
  // and the same normalization is added as the LAST entries of redirects(), after the legacy rules,
  // so every legacy URL in either form gets exactly one 301.
  skipTrailingSlashRedirect: true,

  async redirects() {
    return [
      ...apexRedirects(),
      // statusCode 301, not permanent: true (which sends 308). The live site sends 301.
      ...loadLegacyRedirects(),
      ...TRAILING_SLASH_REDIRECTS,
    ];
  },
};

export default nextConfig;
