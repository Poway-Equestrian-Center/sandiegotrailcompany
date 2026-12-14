import { Cormorant_Garamond, DM_Sans } from 'next/font/google';

// Same families, weights and styles the Astro site loaded from the Google Fonts CSS API, now
// self-hosted at build time. Use var(--font-dm-sans) / var(--font-cormorant), never the family
// names: next/font renames the families.
export const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-dm-sans',
});

export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
});
