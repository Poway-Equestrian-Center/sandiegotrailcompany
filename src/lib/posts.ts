import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';
import { imageSize } from 'image-size';
import { z } from 'zod';

/**
 * Blog content loader. Replaces Astro's content collection (src/content.config.ts): same folder
 * (src/data/post), same frontmatter schema, same ids (file name without extension), drafts excluded,
 * newest first. Runs at build time only.
 */

const POSTS_DIR = path.join(process.cwd(), 'src/data/post');
export const POSTS_PER_PAGE = 9;

const metadataSchema = z
  .object({
    title: z.string().optional(),
    ignoreTitleTemplate: z.boolean().optional(),
    canonical: z.url().optional(),
    robots: z.object({ index: z.boolean().optional(), follow: z.boolean().optional() }).optional(),
    description: z.string().optional(),
    openGraph: z
      .object({
        url: z.string().optional(),
        siteName: z.string().optional(),
        images: z
          .array(z.object({ url: z.string(), width: z.number().optional(), height: z.number().optional() }))
          .optional(),
        locale: z.string().optional(),
        type: z.string().optional(),
      })
      .optional(),
    twitter: z
      .object({ handle: z.string().optional(), site: z.string().optional(), cardType: z.string().optional() })
      .optional(),
  })
  .optional();

const postSchema = z.object({
  publishDate: z.date().optional(),
  updateDate: z.date().optional(),
  draft: z.boolean().optional(),
  title: z.string(),
  excerpt: z.string().optional(),
  image: z.string().optional(),
  video: z
    .object({
      src: z.string(),
      poster: z.string().optional(),
      width: z.number().optional(),
      height: z.number().optional(),
      label: z.string(),
      caption: z.string().optional(),
    })
    .optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  author: z.string().optional(),
  metadata: metadataSchema,
});

export type PostData = z.infer<typeof postSchema>;

export interface Post {
  /** File name without extension; also the URL slug (/blog/<id>/). */
  id: string;
  format: 'md' | 'mdx';
  data: PostData;
  /** Raw body after the frontmatter, as Astro's `post.body`. */
  body: string;
}

let cache: Post[] | undefined;

export function getAllPosts(): Post[] {
  if (cache) return cache;
  const files = fs.readdirSync(POSTS_DIR).filter((f) => /\.mdx?$/.test(f));
  cache = files
    .map((file) => {
      const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
      const { data, content } = matter(raw);
      const parsed = postSchema.safeParse(data);
      if (!parsed.success) throw new Error(`Invalid frontmatter in ${file}: ${parsed.error.message}`);
      return {
        id: file.replace(/\.mdx?$/, ''),
        format: file.endsWith('.mdx') ? 'mdx' : 'md',
        data: parsed.data,
        body: content,
      } satisfies Post;
    })
    .filter((post) => !post.data.draft)
    .sort((a, b) => (b.data.publishDate?.valueOf() ?? 0) - (a.data.publishDate?.valueOf() ?? 0));
  return cache;
}

export const getPost = (id: string) => getAllPosts().find((post) => post.id === id);

export const lastPage = () => Math.max(1, Math.ceil(getAllPosts().length / POSTS_PER_PAGE));

export const getPage = (page: number) => getAllPosts().slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

/** Dates as the Astro build printed them (en-US long form). UTC so the day never shifts with the build machine. */
export const fmtDate = (d?: Date) =>
  d ? d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : '';

/** Pixel size of an image in public/, so next/image can reserve the right box. */
export function publicImageSize(src: string): { width: number; height: number } | undefined {
  if (!src.startsWith('/')) return undefined;
  const { width, height } = imageSize(fs.readFileSync(path.join(process.cwd(), 'public', src)));
  return width && height ? { width, height } : undefined;
}
