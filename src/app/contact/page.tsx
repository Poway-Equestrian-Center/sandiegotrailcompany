import type { Metadata } from 'next';

import Icon from '~/components/common/Icon';
import Link from '~/components/common/Link';
import { buildMetadata } from '~/lib/metadata';

import ContactForm from './ContactForm';

// ─────────────────────────────────────────────────────────────
// Web3Forms access key — get yours free at https://web3forms.com
// (enter info@sandiegotrailcompany.com, then paste the key it emails you).
// This key is safe to commit; it only routes submissions to your inbox.
// ─────────────────────────────────────────────────────────────
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '30da4020-0add-4a32-bdb4-5e943ca249da';

const meta = {
  title: 'Contact',
  description:
    'Get in touch with San Diego Trail Company in Poway, CA — questions about guided trail rides, ranch stays, private events, or our horse rescue mission.',
};

export const metadata: Metadata = buildMetadata({ ...meta, path: '/contact/' });

/** Ported from src/pages/contact.astro. */
export default function Page() {
  return (
    <>
      {/* Header band (dark so the transparent nav stays readable) */}
      <section className="px-6 lg:px-12 pt-32 pb-16 lg:pt-40 lg:pb-20" style={{ backgroundColor: '#3b2314' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="uppercase tracking-[0.2em] mb-4" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Get in Touch
          </div>
          <h1
            className="text-white mb-5"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(44px,7vw,72px)',
              fontWeight: '300',
              lineHeight: '1.05',
            }}
          >
            Contact
          </h1>
          <p className="text-white" style={{ fontSize: '18px', opacity: '0.82', maxWidth: '560px', lineHeight: '1.7' }}>
            Questions about a trail ride, ranch stay, private event, or our rescue mission? Send us a note and we'll get
            back to you — usually within one business day.
          </p>
        </div>
      </section>

      {/* Form + details */}
      <section className="px-6 lg:px-12 py-16 lg:py-24" style={{ backgroundColor: '#f5f0e8' }}>
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16">
          {/* Form */}
          <div>
            <ContactForm accessKey={WEB3FORMS_ACCESS_KEY} />
          </div>

          {/* Contact details */}
          <aside aria-label="Contact details" className="flex flex-col gap-8">
            <div>
              <div className="uppercase tracking-[0.2em] mb-3" style={{ fontSize: '11px', color: '#8a9e7b' }}>
                Visit
              </div>
              <Link
                href="https://maps.google.com/?q=14875+Mina+De+Oro+Poway+CA+92064"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#c49a3c] transition-colors"
                style={{ fontSize: '16px', color: '#2c2c2c', textDecoration: 'none', lineHeight: '1.7' }}
              >
                14875 Mina De Oro
                <br />
                Poway, CA 92064
              </Link>
            </div>

            <div>
              <div className="uppercase tracking-[0.2em] mb-3" style={{ fontSize: '11px', color: '#8a9e7b' }}>
                Call or Email
              </div>
              <p style={{ fontSize: '16px', color: '#2c2c2c', lineHeight: '1.9' }}>
                <Link
                  href="tel:+18587486441"
                  className="hover:text-[#c49a3c] transition-colors"
                  style={{ color: '#2c2c2c', textDecoration: 'none' }}
                >
                  858-748-6441
                </Link>
                <br />
                <Link
                  href="mailto:ride@powayequestriancenter.com"
                  className="hover:text-[#c49a3c] transition-colors break-all"
                  style={{ color: '#2c2c2c', textDecoration: 'none' }}
                >
                  ride@powayequestriancenter.com
                </Link>
              </p>
            </div>

            <div>
              <div className="uppercase tracking-[0.2em] mb-3" style={{ fontSize: '11px', color: '#8a9e7b' }}>
                Hours
              </div>
              <p style={{ fontSize: '16px', color: '#2c2c2c', lineHeight: '1.8' }}>
                Mon–Fri: 9am – 5pm
                <br />
                Sat–Sun: 9am – 4pm
              </p>
            </div>

            <div>
              <div className="uppercase tracking-[0.2em] mb-3" style={{ fontSize: '11px', color: '#8a9e7b' }}>
                Follow
              </div>
              <div className="flex gap-4">
                <Link
                  href="https://www.instagram.com/horse_adventure_vacation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:opacity-70 transition-opacity"
                >
                  <Icon name="tabler:brand-instagram" className="w-6 h-6" style={{ color: '#8a9e7b' }} />
                </Link>
                <Link
                  href="https://www.facebook.com/sandiegotrailcompany/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:opacity-70 transition-opacity"
                >
                  <Icon name="tabler:brand-facebook" className="w-6 h-6" style={{ color: '#8a9e7b' }} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
