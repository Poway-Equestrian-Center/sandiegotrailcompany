import PostShareClient from '~/components/blog/PostShareClient';
import Icon from '~/components/common/Icon';

interface Props {
  url: string;
  title: string;
  summary?: string;
  video?: { src: string; filename: string };
  className?: string;
  prefetch?: boolean;
}

/** Share bar for blog posts: Facebook, Instagram, native share sheet, email and copy link. Port of PostShare.astro. */
export default function PostShare({ url, title, summary, video, className = '', prefetch }: Props) {
  const caption = summary ? `${summary}\n\n${url}` : `${title}\n\n${url}`;
  return (
    <PostShareClient
      className={`post-share flex flex-wrap items-center gap-2 ${className}`}
      url={url}
      title={title}
      caption={caption}
      video={video}
      prefetch={prefetch}
    >
      <span className="uppercase mr-1" style={{ fontSize: '12px', letterSpacing: '0.15em', color: '#3b2314' }}>
        Share
      </span>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="share-btn"
        data-share="facebook"
        aria-label="Share on Facebook (opens in new tab)"
      >
        <Icon name="tabler:brand-facebook" className="w-5 h-5" aria-hidden="true" />
      </a>
      <button type="button" className="share-btn" data-share="instagram" aria-label="Share on Instagram">
        <Icon name="tabler:brand-instagram" className="w-5 h-5" aria-hidden="true" />
      </button>
      <button type="button" className="share-btn" data-share="native" aria-label="Share with another app">
        <Icon name="tabler:share" className="w-5 h-5" aria-hidden="true" />
      </button>
      <a
        href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(caption)}`}
        className="share-btn"
        aria-label="Share by email"
      >
        <Icon name="tabler:mail" className="w-5 h-5" aria-hidden="true" />
      </a>
      <button type="button" className="share-btn" data-share="copy" aria-label="Copy link to this article">
        <Icon name="tabler:link" className="w-5 h-5" aria-hidden="true" />
      </button>
      <span
        className="share-status basis-full"
        role="status"
        aria-live="polite"
        style={{ fontSize: '13px', color: '#5f7052' }}
      ></span>
    </PostShareClient>
  );
}
