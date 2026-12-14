import type { Metadata } from 'next';

import Icon from '~/components/common/Icon';
import JsonLd from '~/components/common/JsonLd';
import Link from '~/components/common/Link';
import { css } from '~/lib/css';
import { buildMetadata } from '~/lib/metadata';

const CONTACT_URL = '/contact/';

const meta = {
  title: 'Corporate Retreats & Team Building in San Diego',
  description:
    'Horse-powered leadership retreats and team building in Poway, CA — 30 minutes from downtown San Diego. Half-day and full-day programs, facilitated debriefs, teams up to 40.',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Corporate Retreats & Team Building – San Diego Trail Company',
  description: 'Equine-assisted corporate retreats and team-building programs on a working ranch in Poway, CA.',
  provider: { '@type': 'LocalBusiness', name: 'San Diego Trail Company', url: 'https://www.sandiegotrailcompany.com' },
  areaServed: { '@type': 'City', name: 'San Diego', addressRegion: 'CA' },
};

const heroImg = '/images/sdtc/leadership-retreats.jpg';

const facts = [
  { value: '40', label: 'Participants per team' },
  { value: '30 min', label: 'From downtown San Diego' },
  { value: 'Half & Full', label: 'Day program options' },
  { value: '1', label: 'Working ranch venue' },
];

const included = [
  {
    title: 'Horse-powered team building',
    description:
      'Horses respond to presence, not titles — equine-led exercises that build real trust between teammates.',
    icon: 'tabler:horse',
  },
  {
    title: 'Facilitated debrief sessions',
    description:
      'Half-day and full-day programs, each with a facilitated debrief so the lessons carry back to the office.',
    icon: 'tabler:users',
  },
  {
    title: 'Custom group activities',
    description:
      "Programs are built around your team's size and goals, on a working ranch 30 minutes from downtown San Diego.",
    icon: 'tabler:adjustments',
  },
  {
    title: 'Teams up to 40 people',
    description: 'From small leadership groups to full department offsites, up to 40 participants per program.',
    icon: 'tabler:users-group',
  },
];

export const metadata: Metadata = buildMetadata({ ...meta, path: '/stay-and-celebrate/corporate-retreats/' });

/** Ported from src/pages/stay-and-celebrate/corporate-retreats.astro. */
export default function Page() {
  return (
    <>
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section
        aria-label="Corporate retreats hero"
        className="relative flex items-end"
        style={{ height: '70vh', minHeight: '480px' }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={css(`background-image:url(${heroImg});`)}
        >
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(30,12,4,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)',
            }}
          ></div>
        </div>
        <div className="relative w-full max-w-[1400px] mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
          <div className="uppercase tracking-[0.2em] mb-4" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Stay & Celebrate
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
            Corporate Retreats & Team Building
          </h1>
          <p
            className="text-white mb-8"
            style={{ fontSize: '18px', maxWidth: '560px', opacity: '0.88', lineHeight: '1.7' }}
          >
            Horse-powered leadership retreats on a working ranch in Poway, CA — a team offsite that actually sticks.
          </p>
          <Link
            href={CONTACT_URL}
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
            Plan Your Retreat <Icon name="tabler:arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Quick facts */}
      <section
        aria-label="Corporate retreat facts"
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
        aria-label="What a corporate retreat includes"
        className="px-6 lg:px-12 py-20 lg:py-28"
        style={{ backgroundColor: '#f5f0e8' }}
      >
        <div className="max-w-[800px] mx-auto text-center mb-16">
          <div className="uppercase tracking-[0.2em] mb-6" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Leadership Retreats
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
            A team offsite that actually sticks.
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
      </section>

      {/* Photo strip */}
      <section aria-label="The retreat setting" className="grid sm:grid-cols-3">
        <div
          role="img"
          aria-label="A barrel-style bar and lounge seating under a wood pergola"
          className="h-[260px] bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/marketing/barrel-bar-lounge.jpg)' }}
        ></div>
        <div
          role="img"
          aria-label="A second living room with a dark accent wall, fireplace, and leather sofas"
          className="h-[260px] bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/marketing/second-living-room-fireplace.jpg)' }}
        ></div>
        <div
          role="img"
          aria-label="A backyard covered patio with lounge seating"
          className="h-[260px] bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/marketing/backyard-covered-patio.jpg)' }}
        ></div>
      </section>

      {/* Inquire */}
      <section
        aria-label="Request retreat pricing"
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
            Ready to build your program?
          </h2>
          <p className="mb-10" style={{ fontSize: '16px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.8' }}>
            Send us your dates and headcount and we'll build a tailored quote for your team.
          </p>
          <Link
            href={CONTACT_URL}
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
            Plan Your Retreat <Icon name="tabler:arrow-right" className="w-4 h-4" />
          </Link>
          <p className="mt-6" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
            858-748-6441 · 14875 Mina De Oro, Poway, CA 92064
          </p>
        </div>
      </section>
    </>
  );
}
