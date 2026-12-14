import BlogSearch from '~/components/blog/BlogSearch';
import PostCard, { type PostCardData } from '~/components/blog/PostCard';
import Link from '~/components/common/Link';
import { css } from '~/lib/css';
import { fmtDate, getAllPosts, getPage, lastPage, type Post } from '~/lib/posts';

const toCard = (post: Post): PostCardData => ({
  url: `/blog/${post.id}/`,
  title: post.data.title,
  excerpt: post.data.excerpt ?? '',
  category: post.data.category ?? '',
  image: post.data.image ?? '',
  date: fmtDate(post.data.publishDate),
});

export const pageHref = (n: number) => (n === 1 ? '/blog/' : `/blog/${n}/`);

/** The Journal list for one page. Port of pages/blog/[...page].astro (9 posts a page). */
export default function BlogIndex({ page }: { page: number }) {
  const posts = getPage(page).map(toCard);
  const allPosts = getAllPosts().map(toCard);
  const last = lastPage();
  const prev = page > 1 ? pageHref(page - 1) : undefined;
  const next = page < last ? pageHref(page + 1) : undefined;
  const pageNumbers = Array.from({ length: last }, (_, i) => i + 1);

  const header = (
    <>
      <div className="uppercase tracking-[0.2em] mb-4" style={{ fontSize: '11px', color: '#8a9e7b' }}>
        The Journal
      </div>
      <h1
        className="text-white mb-5"
        style={{
          fontFamily: 'var(--font-cormorant),serif',
          fontSize: 'clamp(44px,7vw,72px)',
          fontWeight: 300,
          lineHeight: 1.05,
        }}
      >
        Stories from the Ranch
      </h1>
      <p className="text-white mb-8" style={{ fontSize: '18px', opacity: 0.82, maxWidth: '560px', lineHeight: 1.7 }}>
        Guides for first-time riders, notes from the trail, and the horses behind our rescue mission.
      </p>
    </>
  );

  const arrowStyle = (href?: string) =>
    css(
      `width:40px;height:40px;background-color:${href ? '#3b2314' : '#e2dccf'};color:${href ? '#fff' : '#a89f8f'};text-decoration:none;pointer-events:${href ? 'auto' : 'none'};`
    );

  return (
    <BlogSearch allPosts={allPosts} header={header}>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {posts.map((post) => (
          <PostCard key={post.url} post={post} />
        ))}
      </div>

      {posts.length === 0 && <p style={{ color: '#2c2c2c' }}>No posts yet — check back soon.</p>}

      {last > 1 && (
        <nav aria-label="Journal pagination" className="flex items-center justify-center gap-2 mt-16">
          <Link
            href={prev ?? '#'}
            aria-disabled={!prev}
            className="inline-flex items-center justify-center rounded-full transition-all hover:brightness-110"
            style={arrowStyle(prev)}
          >
            ←
          </Link>
          {pageNumbers.map((n) => (
            <Link
              key={n}
              href={pageHref(n)}
              className="inline-flex items-center justify-center rounded-full transition-all"
              style={css(
                `width:40px;height:40px;font-size:14px;text-decoration:none;background-color:${n === page ? '#c49a3c' : 'transparent'};color:#3b2314;border:1px solid ${n === page ? '#c49a3c' : 'rgba(59,35,20,0.2)'};`
              )}
            >
              {n}
            </Link>
          ))}
          <Link
            href={next ?? '#'}
            aria-disabled={!next}
            className="inline-flex items-center justify-center rounded-full transition-all hover:brightness-110"
            style={arrowStyle(next)}
          >
            →
          </Link>
        </nav>
      )}
    </BlogSearch>
  );
}

export const blogIndexMeta = (page: number) => ({
  title: page > 1 ? `Journal – Page ${page}` : 'Journal',
  description:
    'Stories, guides, and news from San Diego Trail Company — trail rides, ranch life, and our horse rescue mission in Poway, CA.',
  robots: { index: page === 1, follow: true },
  path: pageHref(page),
});
