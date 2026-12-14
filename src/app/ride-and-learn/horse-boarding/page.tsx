import type { Metadata } from 'next';

import Icon from '~/components/common/Icon';
import JsonLd from '~/components/common/JsonLd';
import Link from '~/components/common/Link';
import { buildMetadata } from '~/lib/metadata';

const BOARDING_URL = 'https://www.powayequestriancenter.com/boarding';
const CONTACT_EMAIL = 'ride@powayequestriancenter.com';
const PHONE_DISPLAY = '858-748-6441';
const PHONE_TEL = 'tel:+18587486441';
const PHONE_SMS = 'sms:+18587486441';

const meta = {
  title: 'Horse Boarding at Poway Equestrian Center',
  description:
    'Full-care horse boarding in Poway, CA — 64 stalls, five arenas, 24/7 on-site staff, and direct Iron Mountain trail access. Presented by our affiliate, Poway Equestrian Center.',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Horse Boarding – Poway Equestrian Center',
  description:
    'Full-care horse boarding with daily feeding, stall care, turnout, and vet/farrier coordination at Poway Equestrian Center.',
  provider: { '@type': 'LocalBusiness', name: 'Poway Equestrian Center', url: 'https://www.powayequestriancenter.com' },
  areaServed: { '@type': 'City', name: 'Poway', addressRegion: 'CA' },
};

const facts = [
  { value: '64', label: 'Full-care stalls' },
  { value: '5', label: 'Arenas & round pens' },
  { value: '24/7', label: 'On-site staff' },
  { value: 'Miles', label: 'Of direct trail access' },
];

const included = [
  {
    title: 'Daily feeding & stall care',
    description: 'Twice-daily feeding tailored to each horse, with stalls cleaned and maintained every morning.',
    icon: 'tabler:apple',
  },
  {
    title: 'Turnout & grooming checks',
    description: 'Daily turnout and routine grooming checks so small concerns get caught early.',
    icon: 'tabler:sun',
  },
  {
    title: 'Vet & farrier coordination',
    description: "Staff coordinate directly with your horse's vet and farrier for routine and emergency care.",
    icon: 'tabler:stethoscope',
  },
  {
    title: 'Arena & trail access',
    description: 'Full use of the arenas, round pens, and direct access to the Iron Mountain trail system.',
    icon: 'tabler:map-2',
  },
];

export const metadata: Metadata = buildMetadata({ ...meta, path: '/ride-and-learn/horse-boarding/' });

/** Ported from src/pages/ride-and-learn/horse-boarding.astro. */
export default function Page() {
  return (
    <>
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section
        aria-label="Horse boarding hero"
        className="relative flex items-end overflow-hidden"
        style={{ height: '70vh', minHeight: '480px' }}
      >
        <video
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/horse-boarding-hero.mp4"
        ></video>
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(30,12,4,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)',
          }}
        ></div>
        <div className="relative w-full max-w-[1400px] mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
          <div className="uppercase tracking-[0.2em] mb-4" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Ride & Learn
          </div>
          <h1
            className="text-white mb-6"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(40px,6.5vw,72px)',
              fontWeight: '300',
              lineHeight: '1.1',
              maxWidth: '760px',
            }}
          >
            Horse Boarding at Poway Equestrian Center
          </h1>
          <p
            className="text-white mb-8"
            style={{ fontSize: '18px', maxWidth: '560px', opacity: '0.88', lineHeight: '1.7' }}
          >
            Full-care boarding on the same Poway property, provided by our affiliate Poway Equestrian Center — daily
            feeding, stall care, turnout, and direct trail access, watched over around the clock.
          </p>
          <Link
            href={BOARDING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full transition-all hover:brightness-110"
            style={{
              backgroundColor: '#c49a3c',
              color: '#3b2314',
              fontSize: '13px',
              fontWeight: '500',
              height: '48px',
              paddingLeft: '32px',
              paddingRight: '32px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            Learn More & See Rates <Icon name="tabler:arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Quick facts */}
      <section
        aria-label="Boarding facility facts"
        className="px-6 lg:px-12 py-16 lg:py-20"
        style={{ backgroundColor: '#3b2314' }}
      >
        <div className="max-w-[1100px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {facts.map((fact, i) => (
            <div key={i}>
              <div
                className="mb-2"
                style={{
                  fontFamily: 'var(--font-cormorant),serif',
                  fontSize: 'clamp(32px,4vw,44px)',
                  fontWeight: '400',
                  color: '#c49a3c',
                }}
              >
                {fact.value}
              </div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', letterSpacing: '0.05em' }}>
                {fact.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What's included */}
      <section
        aria-label="What full-care boarding includes"
        className="px-6 lg:px-12 py-20 lg:py-28"
        style={{ backgroundColor: '#f5f0e8' }}
      >
        <div className="max-w-[800px] mx-auto text-center mb-16">
          <div className="uppercase tracking-[0.2em] mb-6" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Full-Care Boarding
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(32px,4vw,48px)',
              fontWeight: '400',
              color: '#3b2314',
              lineHeight: '1.25',
            }}
          >
            Every detail, covered.
          </h2>
        </div>
        <div className="max-w-[1100px] mx-auto grid sm:grid-cols-2 gap-8">
          {included.map((item, i) => (
            <div key={i} className="p-8 rounded-lg" style={{ backgroundColor: '#edeae0' }}>
              <Icon name={item.icon} className="w-7 h-7 mb-4" style={{ color: '#c49a3c' }} />
              <h3
                className="mb-3"
                style={{
                  fontFamily: 'var(--font-cormorant),serif',
                  fontSize: '22px',
                  fontWeight: '400',
                  color: '#3b2314',
                }}
              >
                {item.title}
              </h3>
              <p style={{ fontSize: '15px', color: '#2c2c2c', lineHeight: '1.7', opacity: '0.85' }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
        <div className="max-w-[1100px] mx-auto grid sm:grid-cols-2 gap-8 mt-8">
          <div
            role="img"
            aria-label="A woman stands at the arena rail beside two paint horses"
            className="h-[280px] rounded-lg bg-cover bg-center"
            style={{ backgroundImage: 'url(/images/marketing/arena-rail-portrait-1.jpg)' }}
          ></div>
          <div
            role="img"
            aria-label="A companion shot of the same woman and horses at the arena rail"
            className="h-[280px] rounded-lg bg-cover bg-center"
            style={{ backgroundImage: 'url(/images/marketing/arena-rail-portrait-2.jpg)' }}
          ></div>
        </div>
        <p className="text-center mt-12" style={{ fontSize: '14px', color: '#2c2c2c', opacity: '0.7' }}>
          Plans range from self-muck lease board to full board with hay included — every plan can be tailored to your
          horse.{' '}
          <Link
            href={BOARDING_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#c49a3c', textDecoration: 'underline' }}
          >
            See current boarding rates
          </Link>
          .
        </p>
      </section>

      {/* Inquire */}
      <section
        aria-label="Inquire about boarding"
        className="px-6 lg:px-12 py-20 lg:py-24 text-center"
        style={{ backgroundColor: '#3b2314' }}
      >
        <div className="max-w-[640px] mx-auto">
          <div className="uppercase tracking-[0.2em] mb-5" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Get In Touch
          </div>
          <h2
            className="text-white mb-6"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(28px,4vw,44px)',
              fontWeight: '300',
              lineHeight: '1.2',
            }}
          >
            Ready to schedule a tour?
          </h2>
          <p className="mb-10" style={{ fontSize: '16px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.8' }}>
            Reach the Poway Equestrian Center boarding team directly by phone, text, or email.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={PHONE_TEL}
              className="inline-flex items-center gap-2 rounded-full transition-all hover:brightness-110"
              style={{
                backgroundColor: '#c49a3c',
                color: '#3b2314',
                fontSize: '13px',
                fontWeight: '500',
                height: '48px',
                paddingLeft: '28px',
                paddingRight: '28px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <Icon name="tabler:phone" className="w-4 h-4" /> Call Now
            </Link>
            <Link
              href={PHONE_SMS}
              className="inline-flex items-center gap-2 rounded-full border transition-all hover:brightness-110"
              style={{
                borderColor: '#c49a3c',
                color: '#c49a3c',
                fontSize: '13px',
                fontWeight: '500',
                height: '48px',
                paddingLeft: '28px',
                paddingRight: '28px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <Icon name="tabler:message" className="w-4 h-4" /> Text Us Now
            </Link>
            <Link
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full border transition-all hover:brightness-110"
              style={{
                borderColor: '#c49a3c',
                color: '#c49a3c',
                fontSize: '13px',
                fontWeight: '500',
                height: '48px',
                paddingLeft: '28px',
                paddingRight: '28px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <Icon name="tabler:mail" className="w-4 h-4" /> Email Us
            </Link>
          </div>
          <p className="mt-6" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
            {PHONE_DISPLAY} — call or text · {CONTACT_EMAIL}
          </p>
        </div>
      </section>

      {/* Two entities disclaimer */}
      <section
        aria-label="About our affiliation with Poway Equestrian Center"
        className="px-6 lg:px-12 py-16 lg:py-20"
        style={{ backgroundColor: '#f5f0e8' }}
      >
        <div className="max-w-[720px] mx-auto text-center">
          <div className="uppercase tracking-[0.2em] mb-5" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Please Note
          </div>
          <p style={{ fontSize: '15px', color: '#2c2c2c', lineHeight: '1.8', opacity: '0.8' }}>
            San Diego Trail Company and Poway Equestrian Center are two separate, affiliated businesses sharing the same
            Poway property. San Diego Trail Company offers guided trail rides, lessons, camps, and other experiences
            where people and horses interact directly. Poway Equestrian Center is dedicated strictly to horse boarding
            and care, with human contact limited to the horses' caretakers.
          </p>
        </div>
      </section>
    </>
  );
}
