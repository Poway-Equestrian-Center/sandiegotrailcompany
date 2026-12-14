import NextImage from 'next/image';
import type { CSSProperties } from 'react';

type Layout = 'constrained' | 'responsive' | 'fullWidth' | 'fixed' | 'cover';

export interface ImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  layout?: Layout;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  style?: CSSProperties;
}

/**
 * Port of AstroWind's common/Image.astro on top of next/image. The layout modes produce the same inline
 * styles the Astro component did, so boxes size identically. The difference is delivery: Astro emitted the
 * original public/ files (and rewrote Unsplash URLs), next/image serves resized WebP/AVIF variants.
 */
export default function Image({
  src,
  alt,
  width: w,
  height: h,
  sizes,
  layout = 'constrained',
  className,
  loading = 'lazy',
  fetchPriority,
  style,
}: ImageProps) {
  const aspectRatio = w && h ? `${w / h}` : undefined;
  const base: CSSProperties = { objectFit: 'cover', objectPosition: 'center' };
  const byLayout: Record<Layout, CSSProperties> = {
    fixed: { width: `${w}px`, height: `${h}px`, objectPosition: 'top left' },
    constrained: { maxWidth: `${w}px`, maxHeight: `${h}px`, aspectRatio, width: '100%' },
    fullWidth: { width: '100%', height: `${h}px` },
    responsive: { width: '100%', height: 'auto', aspectRatio },
    cover: { maxWidth: '100%', maxHeight: '100%' },
  };

  return (
    <NextImage
      src={src}
      alt={alt}
      width={w}
      height={h}
      sizes={sizes}
      className={className}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      style={{ ...base, ...byLayout[layout], ...style }}
    />
  );
}
