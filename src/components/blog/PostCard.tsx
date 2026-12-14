import Link from '~/components/common/Link';

export interface PostCardData {
  url: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
}

/** Journal card, shared by the paged list and the search results (same markup as both Astro versions). */
export default function PostCard({ post }: { post: PostCardData }) {
  return (
    <article className="flex flex-col">
      <Link href={post.url} className="block group" style={{ textDecoration: 'none' }}>
        {post.image && (
          <div
            className="w-full h-[220px] bg-cover bg-center rounded-lg mb-5"
            style={{ backgroundImage: `url(${post.image})` }}
          />
        )}
        {post.category && (
          <div className="uppercase tracking-[0.15em] mb-3" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            {post.category}
          </div>
        )}
        <h2
          className="mb-3 group-hover:text-[#c49a3c] transition-colors"
          style={{
            fontFamily: 'var(--font-cormorant),serif',
            fontSize: '26px',
            fontWeight: 400,
            color: '#3b2314',
            lineHeight: 1.2,
          }}
        >
          {post.title}
        </h2>
        {post.excerpt && (
          <p className="mb-4" style={{ fontSize: '15px', color: '#2c2c2c', lineHeight: 1.7, opacity: 0.85 }}>
            {post.excerpt}
          </p>
        )}
        <div style={{ fontSize: '12px', color: '#8a9e7b', letterSpacing: '0.05em' }}>{post.date}</div>
      </Link>
    </article>
  );
}
