'use client';

import { useState, type ReactNode } from 'react';

import PostCard, { type PostCardData } from '~/components/blog/PostCard';

interface Props {
  allPosts: PostCardData[];
  header: ReactNode;
  /** The server-rendered page of posts, shown while the search box is empty. */
  children: ReactNode;
}

/**
 * The Journal's two sections with the client-side search from [...page].astro: typing in the box hides
 * the paged view and lists matches from every post (title, excerpt, category).
 */
export default function BlogSearch({ allPosts, header, children }: Props) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const matches = q
    ? allPosts.filter((post) => [post.title, post.excerpt, post.category].some((f) => f.toLowerCase().includes(q)))
    : [];

  return (
    <>
      <section className="px-6 lg:px-12 pt-32 pb-16 lg:pt-40 lg:pb-20" style={{ backgroundColor: '#3b2314' }}>
        <div className="max-w-[1200px] mx-auto">
          {header}
          <div className="relative max-w-[420px]">
            <input
              id="blog-search"
              type="search"
              placeholder="Search articles…"
              aria-label="Search articles"
              className="w-full rounded-full outline-none"
              style={{
                height: '46px',
                padding: '0 20px',
                fontSize: '15px',
                backgroundColor: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.25)',
                color: '#fff',
              }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-16 lg:py-24" style={{ backgroundColor: '#f5f0e8' }}>
        <div className="max-w-[1200px] mx-auto">
          <p id="search-status" className={q ? 'mb-8' : 'mb-8 hidden'} style={{ fontSize: '14px', color: '#8a9e7b' }}>
            {q ? `${matches.length} article${matches.length === 1 ? '' : 's'} matching “${query.trim()}”` : ''}
          </p>

          <div id="paged-view" className={q ? 'hidden' : undefined}>
            {children}
          </div>

          <div
            id="search-results"
            className={
              q && matches.length
                ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-10'
                : 'hidden grid md:grid-cols-2 lg:grid-cols-3 gap-10'
            }
          >
            {matches.map((post) => (
              <PostCard key={post.url} post={post} />
            ))}
          </div>
          <p id="no-results" className={q && !matches.length ? undefined : 'hidden'} style={{ color: '#2c2c2c' }}>
            No articles matched your search.
          </p>
        </div>
      </section>
    </>
  );
}
