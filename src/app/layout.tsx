import type { Metadata } from 'next';

import { cormorant, dmSans } from './fonts';
import './globals.css';

// Scaffold only. The full root layout (metadata, consent default, GTM, header, footer) is ported in Phase 3.
export const metadata: Metadata = {
  metadataBase: new URL('https://www.sandiegotrailcompany.com'),
  title: 'San Diego Trail Company',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${dmSans.variable} ${cormorant.variable} 2xl:text-[20px]`}>
      <body className="antialiased text-default bg-page tracking-tight">{children}</body>
    </html>
  );
}
