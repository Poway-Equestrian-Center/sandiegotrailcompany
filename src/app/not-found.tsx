import type { Metadata } from 'next';

import Link from '~/components/common/Link';
import { buildMetadata } from '~/lib/metadata';

// Port of pages/404.astro, served with a 404 status and noindex. The Astro build gave it a canonical of
// /404/, which is not a real page; it gets no canonical or og:url here (MIGRATION.md R7). Without the explicit
// nulls the root layout's homepage canonical would apply.
const base = buildMetadata({ title: 'Page Not Found', path: '/404/', robots: { index: false, follow: true } });
export const metadata: Metadata = {
  ...base,
  alternates: { canonical: null },
  openGraph: { ...base.openGraph, url: undefined },
};

export default function NotFound() {
  return (
    <section
      className="min-h-screen flex items-center justify-center px-6 text-center"
      style={{ backgroundColor: '#3b2314' }}
    >
      <div className="max-w-[600px] mx-auto">
        <div className="uppercase tracking-[0.2em] mb-6" style={{ fontSize: '11px', color: '#8a9e7b' }}>
          San Diego Trail Company
        </div>
        <h1
          className="text-white mb-6"
          style={{
            fontFamily: 'var(--font-cormorant),serif',
            fontSize: 'clamp(48px,9vw,88px)',
            fontWeight: 300,
            lineHeight: 1.05,
          }}
        >
          This trail leads nowhere.
        </h1>
        <p
          className="text-white mb-10 mx-auto"
          style={{ fontSize: '17px', opacity: 0.85, maxWidth: '440px', lineHeight: 1.7 }}
        >
          The page you're looking for has wandered off. Let's get you back to open ground.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-10 rounded-full transition-all hover:brightness-110"
          style={{
            backgroundColor: '#c49a3c',
            color: '#3b2314',
            fontSize: '13px',
            fontWeight: 500,
            height: '48px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            textDecoration: 'none',
          }}
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
