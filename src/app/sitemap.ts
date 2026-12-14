import type { MetadataRoute } from 'next';

import { sitemapUrls } from '~/lib/sitemap';

/** /sitemap.xml: the same list as /sitemap-0.xml, for crawlers that guess the conventional name. */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapUrls().map((url) => ({ url }));
}
