import type { MetadataRoute } from 'next';

import { SITE } from '~/lib/config';

/** Same rules as the Astro build's robots.txt (public/robots.txt plus the Sitemap line it appended). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', disallow: '/events/matcha-on-ice' },
    sitemap: `${SITE.url}/sitemap-index.xml`,
  };
}
