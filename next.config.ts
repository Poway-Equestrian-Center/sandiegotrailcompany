import type { NextConfig } from 'next';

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
      // statusCode 301, not permanent: true (which sends 308). The live site sends 301.
      ...loadLegacyRedirects(),
      ...TRAILING_SLASH_REDIRECTS,
    ];
  },
};

export default nextConfig;
