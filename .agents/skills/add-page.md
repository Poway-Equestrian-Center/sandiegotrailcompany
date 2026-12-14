# Add a Page

## Steps

1. Create `src/app/<path>/page.tsx`. The folder path is the URL: `src/app/stay-and-celebrate/weddings/page.tsx`
   is served at `/stay-and-celebrate/weddings/`.
2. Export `metadata` built with `buildMetadata`, passing the page's URL with its trailing slash as `path`.
3. Compose the page from widgets in `src/components/widgets/`, or write the markup directly, as most of
   the hand-written pages do. The header and footer come from `src/app/layout.tsx`, so don't add them.
4. Add the URL to `STATIC_PATHS` in `src/lib/sitemap.ts`, and to `ROUTES` in `scripts/lib/routes.mjs`.
5. Link to it from the nav (`src/components/sdtc/Header.tsx`) or other pages if needed.
6. If the page replaces an old URL, add a rule to `public/_redirects` instead of deleting anything.

## Template

```tsx
import type { Metadata } from 'next';

import JsonLd from '~/components/common/JsonLd';
import Content from '~/components/widgets/Content';
import Hero from '~/components/widgets/Hero';
import { BOOK_URL } from '~/lib/config';
import { buildMetadata } from '~/lib/metadata';

const meta = {
  title: 'Page Title – Short Keyword Phrase in Poway, CA',
  description: 'One or two sentences for search results, about 150 characters.',
};

export const metadata: Metadata = buildMetadata({ ...meta, path: '/your-path/' });

export default function Page() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebPage', name: meta.title }} />

      <Hero
        tagline="Optional tagline"
        title="Page Heading"
        subtitle="Supporting text"
        actions={[
          { variant: 'primary', text: 'Book Now', href: BOOK_URL, target: '_blank' },
          { text: 'Contact Us', href: '/contact/' },
        ]}
        image={{ src: '/images/ride-trail.jpg', alt: 'Describe the photo' }}
      />

      <Content
        title="Section Title"
        items={[
          { title: 'Point one', description: 'Description', icon: 'tabler:horse' },
          { title: 'Point two', description: 'Description', icon: 'tabler:sun' },
        ]}
      />
    </>
  );
}
```

## Available widgets

`Hero`, `HeroText`, `Content`, `Steps`, `FAQs`, `CallToAction` in `src/components/widgets/`, and `ServiceCard`
in `src/components/sdtc/`. See `src/app/shop/page.tsx` for a page built from widgets, and
`src/app/give-and-support/page.tsx` for a hand-written one.

## Notes

- Links: always `~/components/common/Link`, never a raw `<a>` for internal pages (see AGENTS.md).
- Booking buttons use `BOOK_URL` or the exact FareHarbor URL already used for that service; don't change those URLs.
- Icons are `tabler:<name>` from `@iconify-json/tabler`, rendered with `~/components/common/Icon`.
- Pages are server components. Put any interactivity in a small `'use client'` component next to the page.
- Check with `npm run check`, `npm run build`, then `npm start` and `npm run verify -- http://localhost:3000`.
