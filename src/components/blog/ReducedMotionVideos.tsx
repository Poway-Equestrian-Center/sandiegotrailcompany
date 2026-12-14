'use client';

import { useEffect } from 'react';

/** Featured videos autoplay on loop; hold them on the poster for visitors who prefer reduced motion. */
export default function ReducedMotionVideos() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll<HTMLVideoElement>('.post-video').forEach((v) => {
        v.removeAttribute('autoplay');
        v.pause();
      });
    }
  }, []);
  return null;
}
