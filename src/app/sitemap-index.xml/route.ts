import { sitemapIndexResponse } from '~/lib/sitemap';

// Built once at build time; served as a static file.
export const dynamic = 'force-static';

export function GET() {
  return sitemapIndexResponse();
}
