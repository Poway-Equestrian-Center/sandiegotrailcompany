import { SITE } from '~/lib/config';
import { getAllPosts } from '~/lib/posts';

/**
 * Every indexable page, in the order @astrojs/sitemap listed them (alphabetical). Left out on purpose:
 * /events/matcha-on-ice/ (noindex, disallowed in robots.txt) and /service-area/horse-boarding/ (now a 301).
 * Add new pages here.
 */
const STATIC_PATHS = [
  '/',
  '/about/',
  '/blog/',
  '/contact/',
  '/contact/privacy-policy/',
  '/contact/terms-of-service/',
  '/give-and-support/',
  '/landing/',
  '/ride-and-learn/',
  '/ride-and-learn/equus-coaching/',
  '/ride-and-learn/horse-boarding/',
  '/ride-and-learn/horseback-riding/',
  '/ride-and-learn/kids-camps/',
  '/ride-and-learn/train-with-us/',
  '/shop/',
  '/stay-and-celebrate/',
  '/stay-and-celebrate/corporate-retreats/',
  '/stay-and-celebrate/kids-birthday-party/',
  '/stay-and-celebrate/ranch-experience/',
  '/stay-and-celebrate/san-diego-family-trip/',
];

export function sitemapUrls(): string[] {
  const paths = [...STATIC_PATHS, ...getAllPosts().map((post) => `/blog/${post.id}/`)];
  return paths.sort().map((p) => `${SITE.url}${p}`);
}

const xml = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>${body}`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });

/** /sitemap-index.xml, as @astrojs/sitemap wrote it. */
export const sitemapIndexResponse = () =>
  xml(
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${SITE.url}/sitemap-0.xml</loc></sitemap></sitemapindex>`
  );

/** /sitemap-0.xml, as @astrojs/sitemap wrote it. */
export const sitemapPageResponse = () =>
  xml(
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">${sitemapUrls()
      .map((url) => `<url><loc>${url}</loc></url>`)
      .join('')}</urlset>`
  );
