import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';

import { ConsentAndGtmHead, GtmNoscript } from '~/components/analytics/GoogleTagManager';
import PageViewTracker from '~/components/analytics/PageViewTracker';
import IntersectObserver from '~/components/common/IntersectObserver';
import Footer from '~/components/sdtc/Footer';
import Header from '~/components/sdtc/Header';
import { METADATA, SITE } from '~/lib/config';
import { buildMetadata } from '~/lib/metadata';

import { cormorant, dmSans } from './fonts';
import './globals.css';

// Site-wide defaults, ported from src/config.yaml and Metadata.astro. Each page sets its own title,
// description and canonical path with buildMetadata().
export const metadata: Metadata = {
  ...buildMetadata({ path: '/' }),
  metadataBase: new URL(SITE.url),
  title: { default: METADATA.title.default, template: METADATA.title.template },
  ...(SITE.googleSiteVerificationId ? { verification: { google: SITE.googleSiteVerificationId } } : {}),
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={SITE.language}
      dir={SITE.textDirection}
      className={`${dmSans.variable} ${cormorant.variable} 2xl:text-[20px]`}
    >
      <head>
        {/* Consent Mode default, then GTM: first in <head>, before any other script. */}
        <ConsentAndGtmHead />
        <link rel="sitemap" href="/sitemap-index.xml" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="mask-icon" href="/icon.svg" color="#8D46E7" />
      </head>
      <body className="antialiased text-default bg-page tracking-tight">
        <GtmNoscript />

        {/* Skip link: hidden until focused, for keyboard and screen reader users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:rounded-full focus:shadow-lg"
          style={{
            backgroundColor: '#c49a3c',
            color: '#3b2314',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.05em',
            textDecoration: 'none',
          }}
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        <Footer />

        <Suspense fallback={null}>
          <PageViewTracker />
        </Suspense>
        <IntersectObserver />
      </body>
    </html>
  );
}
