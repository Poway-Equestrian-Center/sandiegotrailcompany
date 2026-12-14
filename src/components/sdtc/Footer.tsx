import Image from 'next/image';

import Icon from '~/components/common/Icon';
import Link from '~/components/common/Link';
import { BOOK_URL } from '~/lib/config';

import CurrentYear from './CurrentYear';

const navLinks = [
  { label: 'Ride & Learn', href: '/ride-and-learn/', external: false },
  { label: 'Trail Rides & Lessons', href: '/ride-and-learn/horseback-riding/', external: false },
  { label: 'Kids Summer Camp', href: '/ride-and-learn/kids-camps/', external: false },
  { label: 'Equus Coaching', href: '/ride-and-learn/equus-coaching/', external: false },
  { label: 'Horse Boarding', href: '/ride-and-learn/horse-boarding/', external: false },
  { label: 'Train With Us', href: '/ride-and-learn/train-with-us/', external: false },
  { label: 'Stay & Celebrate', href: '/stay-and-celebrate/', external: false },
  { label: 'Give & Support', href: '/give-and-support/', external: false },
  { label: 'About', href: '/about/', external: false },
  { label: 'Gift Cards', href: '/shop/', external: false },
  { label: 'Blog', href: '/blog/', external: false },
  { label: 'Matcha on Ice', href: '/events/matcha-on-ice/', external: false },
  { label: 'Contact', href: '/contact/', external: false },
];

const muted = 'rgba(255,255,255,0.8)';

/** Site footer, ported from src/components/sdtc/Footer.astro. */
export default function Footer() {
  return (
    <footer
      role="contentinfo"
      aria-label="Site footer"
      className="px-6 lg:px-12 py-16 lg:py-20"
      style={{ backgroundColor: '#3b2314' }}
    >
      <div className="max-w-350 mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="San Diego Trail Company – Home"
              className="block mb-5 rounded-sm"
              style={{ textDecoration: 'none' }}
            >
              <Image
                src="/images/sdtc-logo.png"
                alt="San Diego Trail Company logo"
                width={440}
                height={268}
                sizes="119px"
                style={{ height: '72px', width: 'auto', objectFit: 'contain' }}
              />
            </Link>
            <p
              className="mb-6 italic"
              style={{ fontFamily: 'var(--font-cormorant),serif', fontSize: '15px', color: 'rgba(255,255,255,0.7)' }}
            >
              Where freedom meets the horizon.
            </p>
            <div className="flex gap-4" role="list" aria-label="Social media links">
              <a
                href="https://www.instagram.com/horse_adventure_vacation/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="San Diego Trail Company on Instagram (opens in new tab)"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:opacity-70 transition-opacity"
              >
                <Icon name="tabler:brand-instagram" className="w-5 h-5" style={{ color: '#8a9e7b' }} />
              </a>
              <a
                href="https://www.facebook.com/sandiegotrailcompany/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="San Diego Trail Company on Facebook (opens in new tab)"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:opacity-70 transition-opacity"
              >
                <Icon name="tabler:brand-facebook" className="w-5 h-5" style={{ color: '#8a9e7b' }} />
              </a>
            </div>
          </div>

          {/* Navigate */}
          <nav aria-label="Footer navigation">
            <h2 className="uppercase tracking-[0.15em] mb-6" style={{ fontSize: '13px', color: '#c49a3c' }}>
              Navigate
            </h2>
            <ul className="space-y-3 list-none m-0 p-0">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="hover:text-[#c49a3c] transition-colors rounded-sm"
                    style={{ fontSize: '15px', color: muted, textDecoration: 'none' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit */}
          <div>
            <h2 className="uppercase tracking-[0.15em] mb-6" style={{ fontSize: '13px', color: '#c49a3c' }}>
              Visit
            </h2>
            <address className="not-italic space-y-3" style={{ fontSize: '15px', color: muted }}>
              <p>
                <a
                  href="https://maps.google.com/?q=14875+Mina+De+Oro+Poway+CA+92064"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="14875 Mina De Oro, Poway CA 92064 – Open in Google Maps (opens in new tab)"
                  className="hover:text-[#c49a3c] transition-colors rounded-sm"
                  style={{ color: muted, textDecoration: 'none' }}
                >
                  14875 Mina De Oro
                  <br />
                  Poway, CA 92064
                </a>
              </p>
              <p className="pt-2">
                <span className="block" style={{ fontSize: '13px', color: '#8a9e7b' }}>
                  Hours
                </span>
                <time dateTime="Mo-Fr 09:00-17:00">Mon–Fri: 9am – 5pm</time>
                <br />
                <time dateTime="Sa-Su 09:00-16:00">Sat–Sun: 9am – 4pm</time>
              </p>
            </address>
          </div>

          {/* Book */}
          <div>
            <h2 className="uppercase tracking-[0.15em] mb-6" style={{ fontSize: '13px', color: '#c49a3c' }}>
              Book
            </h2>
            <div className="space-y-4 mb-6" style={{ fontSize: '15px', color: muted }}>
              <p>
                <a
                  href="tel:+18587486441"
                  aria-label="Call us at 858-748-6441"
                  className="hover:text-[#c49a3c] transition-colors rounded-sm"
                  style={{ color: muted, textDecoration: 'none' }}
                >
                  858-748-6441
                </a>
              </p>
              <p>
                <a
                  href="mailto:ride@powayequestriancenter.com"
                  aria-label="Email us at ride@powayequestriancenter.com"
                  className="hover:text-[#c49a3c] transition-colors rounded-sm break-all"
                  style={{ color: muted, textDecoration: 'none' }}
                >
                  ride@powayequestriancenter.com
                </a>
              </p>
            </div>
            <Link
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book your ride experience (opens in new tab)"
              className="w-full px-8 rounded-full transition-all hover:brightness-110 inline-flex items-center justify-center"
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
              Book Your Ride
            </Link>
          </div>
        </div>

        <div
          className="pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{ borderColor: 'rgba(255,255,255,0.1)', fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}
        >
          <span className="text-center sm:text-left">
            © <CurrentYear buildYear={new Date().getFullYear()} /> Poway Equestrian Center. All rights reserved.
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline whitespace-nowrap">
              Website by{' '}
              <a
                href="https://geekycleantechnology.com"
                target="_blank"
                rel="nofollow noopener"
                className="no-underline hover:underline rounded-sm"
                style={{ color: 'inherit', font: 'inherit' }}
              >
                Geeky Clean Technology
              </a>
            </span>
          </span>
          <nav aria-label="Legal links">
            <ul className="flex gap-6 list-none m-0 p-0">
              <li>
                <Link
                  href="/contact/privacy-policy/"
                  className="hover:text-[#c49a3c] transition-colors rounded-sm"
                  style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/terms-of-service/"
                  className="hover:text-[#c49a3c] transition-colors rounded-sm"
                  style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/sitemap-index.xml"
                  className="hover:text-[#c49a3c] transition-colors rounded-sm"
                  style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}
                >
                  Sitemap
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
