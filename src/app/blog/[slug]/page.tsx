import type { Metadata } from 'next';
import NextImage from 'next/image';
import { notFound } from 'next/navigation';

import BlogIndex, { blogIndexMeta } from '~/components/blog/BlogIndex';
import PostBody from '~/components/blog/PostBody';
import PostShare from '~/components/blog/PostShare';
import ReducedMotionVideos from '~/components/blog/ReducedMotionVideos';
import JsonLd from '~/components/common/JsonLd';
import Link from '~/components/common/Link';
import { SITE } from '~/lib/config';
import { buildMetadata } from '~/lib/metadata';
import { buildPostJsonLd, buildPostMetadata, postPath, truncate, bodyToText } from '~/lib/postMeta';
import { fmtDate, getAllPosts, getPost, lastPage, publicImageSize } from '~/lib/posts';

/**
 * /blog/<post-id>/ for each post, and /blog/<n>/ for Journal pages 2 and up (Astro's [...slug] and
 * [...page] routes shared this folder; Next allows one dynamic segment name per level).
 */
export const dynamicParams = false;

/** Journal page number for /blog/2/ and up; undefined for post ids. */
const pageNumber = (slug: string) => (/^\d+$/.test(slug) && Number(slug) > 1 ? Number(slug) : undefined);

export function generateStaticParams() {
  const pages = Array.from({ length: lastPage() - 1 }, (_, i) => ({ slug: String(i + 2) }));
  return [...getAllPosts().map((post) => ({ slug: post.id })), ...pages];
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = pageNumber(slug);
  if (page) return buildMetadata(blogIndexMeta(page));
  const post = getPost(slug);
  if (!post) notFound();
  return buildPostMetadata(post);
}

export default async function BlogSlugPage({ params }: Params) {
  const { slug } = await params;
  const page = pageNumber(slug);
  if (page) return <BlogIndex page={page} />;

  const post = getPost(slug);
  if (!post) notFound();
  const { data } = post;
  const { video } = data;
  const shareUrl = String(new URL(postPath(post), SITE.url));
  // As in Astro: the excerpt, else the meta description (frontmatter override, else the opening text).
  const summary = data.excerpt ?? data.metadata?.description ?? truncate(bodyToText(post.body) || data.title, 158);
  const share = {
    url: shareUrl,
    title: data.title,
    summary,
    video: video && { src: video.src, filename: `${post.id}.mp4` },
  };
  const imageSize = !video && data.image ? publicImageSize(data.image) : undefined;

  return (
    <>
      <JsonLd data={buildPostJsonLd(post)} />
      {/* Header band */}
      <section className="px-6 lg:px-12 pt-32 pb-12 lg:pt-40 lg:pb-14" style={{ backgroundColor: '#3b2314' }}>
        <div className="max-w-[760px] mx-auto">
          {data.category && (
            <div className="uppercase tracking-[0.2em] mb-4" style={{ fontSize: '11px', color: '#8a9e7b' }}>
              {data.category}
            </div>
          )}
          <h1
            className="text-white mb-5"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(34px,5.5vw,56px)',
              fontWeight: 300,
              lineHeight: 1.12,
            }}
          >
            {data.title}
          </h1>
          <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em' }}>
            {fmtDate(data.publishDate)}
            {data.author ? ` · ${data.author}` : ''}
          </div>
        </div>
      </section>

      <article className="px-6 lg:px-12 py-14 lg:py-20" style={{ backgroundColor: '#f5f0e8' }}>
        <div className="max-w-[760px] mx-auto">
          <PostShare {...share} className="mb-8" prefetch />
          {video ? (
            <figure className="mb-10">
              <video
                className="post-video w-full rounded-lg mx-auto"
                style={{ maxWidth: '560px', backgroundColor: '#3b2314' }}
                src={video.src}
                poster={video.poster}
                width={video.width}
                height={video.height}
                aria-label={video.label}
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
              />
              {video.caption && (
                <figcaption className="text-center mt-3" style={{ fontSize: '13px', color: 'rgba(44,44,44,0.66)' }}>
                  {video.caption}
                </figcaption>
              )}
            </figure>
          ) : (
            data.image &&
            imageSize && (
              <NextImage
                src={data.image}
                alt={data.title}
                width={imageSize.width}
                height={imageSize.height}
                sizes="(min-width: 808px) 760px, calc(100vw - 48px)"
                className="w-full rounded-lg mb-10"
                style={{ maxHeight: '460px', objectFit: 'cover', height: 'auto' }}
                loading="lazy"
                decoding="async"
              />
            )
          )}
          <div className="post-body">
            <PostBody post={post} />
          </div>

          <div
            className="mt-14 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
            style={{ borderTop: '1px solid rgba(59,35,20,0.12)' }}
          >
            <PostShare {...share} />
            <Link
              href="/blog/"
              className="inline-flex items-center gap-2 hover:gap-3 transition-all"
              style={{
                fontSize: '13px',
                color: '#c49a3c',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              ← Back to the Journal
            </Link>
          </div>
        </div>
      </article>
      {video && <ReducedMotionVideos />}
    </>
  );
}
