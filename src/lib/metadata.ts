import type { Metadata } from 'next';

import defaultOgImage from '~/assets/images/default-og.jpg';
import { METADATA, SITE } from '~/lib/config';

export interface PageMeta {
  title?: string;
  /** Use the title as-is, without the "%s | San Diego Trail Company" template. */
  ignoreTitleTemplate?: boolean;
  description?: string;
  /** Path of the page, with trailing slash. Used for the canonical URL and og:url. */
  path: string;
  robots?: { index?: boolean; follow?: boolean };
  openGraph?: {
    type?: 'website' | 'article';
    images?: { url: string; width?: number; height?: number }[];
    publishedTime?: string;
    modifiedTime?: string;
    section?: string;
    tags?: string[];
    videos?: { url: string; secureUrl?: string; type?: string; width?: number; height?: number }[];
  };
}

/**
 * Builds page metadata the way the Astro site's Metadata.astro (astro-seo) did:
 * - <title> through the site template unless ignoreTitleTemplate
 * - canonical and og:url = site URL + path
 * - og:title / og:image:alt = the page title WITHOUT the template
 * - og:image defaults to the 1200x628 site image
 * - robots index,follow unless overridden
 * - twitter:card summary_large_image
 */
export function buildMetadata(meta: PageMeta): Metadata {
  const title = meta.title ?? METADATA.title.default;
  const description = meta.description ?? METADATA.description;
  const index = meta.robots?.index ?? true;
  const follow = meta.robots?.follow ?? true;
  const images = meta.openGraph?.images ?? [
    { url: defaultOgImage.src, width: defaultOgImage.width, height: defaultOgImage.height },
  ];
  const og = meta.openGraph ?? {};

  return {
    title: meta.ignoreTitleTemplate ? { absolute: title } : title,
    description,
    alternates: { canonical: meta.path },
    robots: { index, follow },
    openGraph: {
      title,
      description,
      url: meta.path,
      siteName: SITE.name,
      locale: SITE.language,
      type: og.type ?? 'website',
      images: images.map((image) => ({ ...image, alt: title })),
      ...(og.type === 'article'
        ? {
            publishedTime: og.publishedTime,
            modifiedTime: og.modifiedTime,
            section: og.section,
            tags: og.tags,
          }
        : {}),
      ...(og.videos ? { videos: og.videos } : {}),
    },
    twitter: { card: 'summary_large_image' },
  };
}
