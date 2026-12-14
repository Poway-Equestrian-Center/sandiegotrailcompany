import { Cormorant_Garamond, DM_Sans } from 'next/font/google';

// Same families, weights and styles the Astro site loaded from the Google Fonts CSS API, now
// self-hosted at build time. Use var(--font-dm-sans) / var(--font-cormorant), never the family
// names: next/font renames the families.
//
// preload: false. Preloading would fetch all four files (both italics included, 155 KB) at high priority on
// every page, ahead of the hero image or video. Without it the browser downloads only the faces a page
// renders, as it did with the Google Fonts CSS on the Astro site. Measured with scripts/lighthouse.mjs.
export const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  preload: false,
  variable: '--font-dm-sans',
});

export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  preload: false,
  variable: '--font-cormorant',
});
