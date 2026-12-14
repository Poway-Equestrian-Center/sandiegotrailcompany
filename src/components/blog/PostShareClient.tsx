'use client';

import { useEffect, useRef, type ReactNode } from 'react';

// Share bar behaviour, ported from the <script> in PostShare.astro.
//
// Neither Facebook nor Instagram accepts a video attachment from a web link, so when the
// browser can share files (most phones) the Facebook, Instagram and Share buttons open the
// system share sheet with the featured video itself plus the summary and link. Facebook and
// Instagram drop pre-filled text, so the summary and link are also copied for pasting.
// Without file sharing (most desktops), Facebook falls back to its link sharer (the post's
// Open Graph card) and Instagram, which has no web share URL, downloads the video and
// copies the caption.

type ShareBar = HTMLElement & { dataset: DOMStringMap };

// Browsers only allow share() shortly after a tap, so the video is fetched ahead of time
// (only on devices that can share files) and kept here for an instant, synchronous share.
const videoFiles = new Map<string, File | null>();
const pending = new Map<string, Promise<File | null>>();

const canShareVideo = () => {
  try {
    return !!navigator.canShare?.({ files: [new File([''], 'probe.mp4', { type: 'video/mp4' })] });
  } catch {
    return false;
  }
};

const loadVideo = (src: string, name: string) => {
  if (!pending.has(src)) {
    pending.set(
      src,
      fetch(src)
        .then((r) => (r.ok ? r.blob() : null))
        .then((blob) => (blob ? new File([blob], name, { type: blob.type || 'video/mp4' }) : null))
        .catch(() => null)
        .then((file) => {
          videoFiles.set(src, file);
          return file;
        })
    );
  }
  return pending.get(src)!;
};

const say = (bar: ShareBar, message: string) => {
  const status = bar.querySelector('.share-status');
  if (status) status.textContent = message;
};

const copy = (text: string) =>
  navigator.clipboard?.writeText(text).then(
    () => true,
    () => false
  ) ?? Promise.resolve(false);

/** Open the system share sheet with the video (when ready), summary and link. */
const shareVideo = async (bar: ShareBar): Promise<'shared' | 'loading' | 'unsupported'> => {
  const { shareVideo: src, shareTitle: title, shareCaption: text, shareUrl: url } = bar.dataset;
  const file = src ? videoFiles.get(src) : null;
  if (file && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], title, text });
    return 'shared';
  }
  if (src && canShareVideo() && !videoFiles.has(src)) {
    say(bar, 'Getting the video ready… tap again in a moment.');
    void loadVideo(src, bar.dataset.shareVideoName ?? 'video.mp4').then((f) =>
      say(bar, f ? 'Video ready — tap again to share it.' : '')
    );
    return 'loading';
  }
  if (navigator.share) {
    await navigator.share({ title, text, url });
    return 'shared';
  }
  return 'unsupported';
};

const run = async (bar: ShareBar, action: string, event: Event) => {
  const { shareCaption: caption = '', shareUrl: url = location.href, shareVideo: src } = bar.dataset;
  const fileShare = !!src && canShareVideo();

  try {
    if (action === 'copy') {
      say(bar, (await copy(url)) ? 'Link copied.' : 'Copy failed — use the address bar.');
      return;
    }

    if (action === 'facebook') {
      // Desktop: let the link open Facebook's sharer with the article's preview card.
      if (!fileShare) return;
      event.preventDefault();
      void copy(caption);
      if ((await shareVideo(bar)) === 'shared')
        say(bar, 'Caption and link copied — paste them into your Facebook post.');
      return;
    }

    if (action === 'instagram') {
      void copy(caption);
      if (fileShare) {
        if ((await shareVideo(bar)) === 'shared')
          say(bar, 'Caption and link copied — paste them into your Instagram post.');
        return;
      }
      if (src) {
        const a = document.createElement('a');
        a.href = src;
        a.download = bar.dataset.shareVideoName ?? '';
        a.click();
        say(bar, 'Video downloaded and caption copied. Open Instagram to post the video and paste the caption.');
      } else {
        say(bar, 'Caption and link copied. Open Instagram to paste them into your post.');
      }
      return;
    }

    if (action === 'native') {
      void copy(caption);
      if ((await shareVideo(bar)) !== 'loading') say(bar, 'Caption and link copied.');
    }
  } catch (err) {
    // The person closed the share sheet; nothing to report.
    if ((err as DOMException)?.name !== 'AbortError')
      say(bar, 'Sharing didn’t work here — the caption and link are copied.');
  }
};

interface Props {
  className: string;
  url: string;
  title: string;
  caption: string;
  video?: { src: string; filename: string };
  /** Prefetch the video for file sharing. Only the first share bar on the page does this. */
  prefetch?: boolean;
  children: ReactNode;
}

/** The share bar's container. The buttons are rendered on the server and passed in as children. */
export default function PostShareClient({ className, url, title, caption, video, prefetch = false, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = ref.current as ShareBar | null;
    if (!bar) return;
    const cleanups: (() => void)[] = [];
    bar.querySelectorAll<HTMLElement>('[data-share]').forEach((btn) => {
      const onClick = (event: Event) => void run(bar, btn.dataset.share!, event);
      btn.addEventListener('click', onClick);
      cleanups.push(() => btn.removeEventListener('click', onClick));
    });

    // Fetch the featured video in the background on devices that can share it. It is usually
    // already cached because the article autoplays it.
    if (prefetch && bar.dataset.shareVideo && canShareVideo()) {
      const start = () => loadVideo(bar.dataset.shareVideo!, bar.dataset.shareVideoName ?? 'video.mp4');
      if ('requestIdleCallback' in window) {
        const id = requestIdleCallback(() => void start(), { timeout: 4000 });
        cleanups.push(() => cancelIdleCallback(id));
      } else {
        const id = setTimeout(() => void start(), 2000);
        cleanups.push(() => clearTimeout(id));
      }
    }
    return () => cleanups.forEach((fn) => fn());
  }, [prefetch]);

  return (
    <div
      ref={ref}
      className={className}
      role="group"
      aria-label="Share this article"
      data-share-url={url}
      data-share-title={title}
      data-share-caption={caption}
      data-share-video={video?.src}
      data-share-video-name={video?.filename}
    >
      {children}
    </div>
  );
}
