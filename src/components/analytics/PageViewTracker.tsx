'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * Reports client-side page views to GTM (tracking approach (b), see GTM-HANDOFF.md).
 *
 * Next.js navigates between pages without a full page load, so GTM's All Pages trigger only fires on the
 * first page. For every later navigation this pushes { event: 'page_view', page_path, page_location,
 * page_title } to the dataLayer. Nothing is pushed for the first page: All Pages already covers it, and a
 * second signal there would double-count.
 */
export default function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastUrl = useRef<string | null>(null);

  useEffect(() => {
    const url = pathname + (searchParams.size ? `?${searchParams.toString()}` : '');
    if (lastUrl.current === null) {
      // First render = the initial page load. GTM's All Pages trigger handles it.
      lastUrl.current = url;
      return;
    }
    if (url === lastUrl.current) return;
    lastUrl.current = url;
    // Wait a frame so Next.js has applied the new page's <title>.
    const frame = requestAnimationFrame(() => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'page_view',
        page_path: pathname,
        page_location: window.location.href,
        page_title: document.title,
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, searchParams]);

  return null;
}
