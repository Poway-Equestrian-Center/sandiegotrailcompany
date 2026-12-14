import type { Metadata } from 'next';

import rowdyMomsOg from '~/assets/images/rowdy-moms-og.jpg';
import { SITE } from '~/lib/config';
import { buildMetadata } from '~/lib/metadata';
import { publicImageSize, type Post } from '~/lib/posts';

/**
 * Port of src/utils/postMeta.ts: everything is derived from the article itself (title, excerpt or opening
 * paragraph, featured video or image, dates, tags); `metadata` in frontmatter still wins field by field.
 */

const TITLE_SUFFIX = ' | San Diego Trail Company';
const MAX_TITLE = 60;
const MAX_DESCRIPTION = 158;

/** Frontmatter may point at images under src/assets (Astro's ~/assets alias). Those are imported here. */
const ASSET_IMAGES: Record<string, { src: string; width: number; height: number }> = {
  '~/assets/images/events/rowdy-moms-og.jpg': rowdyMomsOg,
};

/** Strip MDX/Markdown syntax from a post body, leaving readable prose. */
export const bodyToText = (body = ''): string =>
  body
    .replace(/^(import|export)\s.*$/gm, '') // MDX imports/exports
    .replace(/<([A-Z]\w*)[^>]*\/>/gs, '') // self-closing components
    .replace(/<([A-Z]\w*)[^>]*>(.*?)<\/\1>/gs, '') // components with children (CTAs)
    .replace(/<[^>]+>/g, ' ') // remaining HTML tags
    .replace(/^#{1,6}\s.*$/gm, '') // headings
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // images
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // links → text
    .replace(/[*_`>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/** Trim text to `max` characters on a word boundary. */
export const truncate = (text: string, max: number): string => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–-]+$/, '')}…`;
};

const resolveImage = (url: string, width?: number, height?: number) => {
  const asset = ASSET_IMAGES[url];
  if (asset) return { url: asset.src, width: asset.width, height: asset.height };
  if (url.startsWith('~/')) throw new Error(`Unknown asset image in post frontmatter: ${url}`);
  const size = width && height ? { width, height } : publicImageSize(url);
  return { url, ...size };
};

export const postPath = (post: Post) => `/blog/${post.id}/`;

export function buildPostMetadata(post: Post): Metadata {
  const { data } = post;
  const override = data.metadata ?? {};

  const title = override.title ?? data.title;
  const description =
    override.description ?? truncate(data.excerpt || bodyToText(post.body) || data.title, MAX_DESCRIPTION);

  // Social card: explicit override, else the video poster (so shares preview the featured video), else the image.
  const autoImage = data.video?.poster ?? data.image;
  const images = override.openGraph?.images
    ? override.openGraph.images.map((i) => resolveImage(i.url, i.width, i.height))
    : autoImage
      ? [resolveImage(autoImage)]
      : undefined;

  const videoUrl = data.video && String(new URL(data.video.src, SITE.url));

  return buildMetadata({
    title,
    // Long headlines read better without the site-name suffix than cut off in search results.
    ignoreTitleTemplate: override.ignoreTitleTemplate ?? title.length + TITLE_SUFFIX.length > MAX_TITLE,
    description,
    path: postPath(post),
    robots: override.robots,
    openGraph: {
      type: 'article',
      ...(images ? { images } : {}),
      publishedTime: data.publishDate?.toISOString(),
      modifiedTime: data.updateDate?.toISOString(),
      section: data.category,
      tags: data.tags,
      ...(data.video && videoUrl
        ? {
            videos: [
              {
                url: videoUrl,
                secureUrl: videoUrl,
                type: 'video/mp4',
                width: data.video.width,
                height: data.video.height,
              },
            ],
          }
        : {}),
    },
  });
}

/** schema.org BlogPosting for the post, built from the same fields as the meta tags. */
export function buildPostJsonLd(post: Post) {
  const { data } = post;
  const abs = (p?: string) => (p ? String(new URL(p, SITE.url)) : undefined);
  const pageUrl = abs(postPath(post));
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: data.title,
    description: data.excerpt,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    datePublished: data.publishDate?.toISOString(),
    dateModified: (data.updateDate ?? data.publishDate)?.toISOString(),
    image: abs(data.image),
    articleSection: data.category,
    keywords: data.tags?.join(', '),
    author: { '@type': 'Organization', name: data.author ?? 'San Diego Trail Company' },
    publisher: { '@type': 'Organization', name: 'San Diego Trail Company', url: abs('/') },
    ...(data.video && {
      video: {
        '@type': 'VideoObject',
        name: data.title,
        description: data.video.label,
        contentUrl: abs(data.video.src),
        thumbnailUrl: abs(data.video.poster ?? data.image),
        uploadDate: data.publishDate?.toISOString(),
      },
    }),
  };
}
