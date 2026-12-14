import type { Metadata } from 'next';

import Icon from '~/components/common/Icon';
import JsonLd from '~/components/common/JsonLd';
import Link from '~/components/common/Link';
import { css } from '~/lib/css';
import { buildMetadata } from '~/lib/metadata';

const BOOK_URL = 'https://fareharbor.com/embeds/book/powaytrailcompany/items/';

const meta = {
  title: 'About Us – Our Story',
  description:
    'For over two decades, San Diego Trail Company has been a family-owned ranch and horse sanctuary in Poway, CA — offering trail rides, lessons, kids camps, and equine rescue.',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About San Diego Trail Company',
  description: 'The story, mission, and people behind San Diego Trail Company in Poway, CA.',
  mainEntity: {
    '@type': 'LocalBusiness',
    name: 'San Diego Trail Company',
    url: 'https://www.sandiegotrailcompany.com',
    telephone: '+1-858-748-6441',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '14875 Mina De Oro',
      addressLocality: 'Poway',
      addressRegion: 'CA',
      postalCode: '92064',
      addressCountry: 'US',
    },
  },
};

const heroImg = '/images/marketing/woman-nuzzling-horse.jpg';

const missionStats = [
  { value: '20+ yrs', label: 'Serving Poway & San Diego County' },
  { value: '200+', label: 'Horses rescued & rehabilitated' },
  { value: '501(c)', label: 'Certified nonprofit status' },
  { value: '5-Star', label: 'Google rating' },
];

const pillars = [
  {
    label: 'Ride & Learn',
    title: 'Trail Rides, Lessons & Camps',
    description:
      'Guided canyon trail rides, private and group riding lessons, and our summer youth camp — all led by experienced guides who know this land and these horses.',
    href: '/ride-and-learn/',
  },
  {
    label: 'Give & Support',
    title: 'Rescue, Rehab, Retire',
    description:
      'Alongside our riding programs, we run a 501(c) nonprofit dedicated to rescuing and rehabilitating neglected horses, giving them a second chance at the ranch.',
    href: '/give-and-support/',
  },
  {
    label: 'Stay & Celebrate',
    title: 'Ranch Stays & Events',
    description:
      'From overnight ranch stays to birthday parties and group events, we open the property beyond riding hours so more people can experience life on the ranch.',
    href: '/stay-and-celebrate/',
  },
];

export const metadata: Metadata = buildMetadata({ ...meta, path: '/about/' });

/** Ported from src/pages/about.astro. */
export default function Page() {
  return (
    <>
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section
        aria-label="About us hero"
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
            San Diego Trail Company
          </div>
          <h1
            className="text-white mb-6"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(44px,7vw,80px)',
              fontWeight: '300',
              lineHeight: '1.1',
              maxWidth: '720px',
            }}
          >
            About Us
          </h1>
          <p
            className="text-white mb-8"
            style={{ fontSize: '18px', maxWidth: '520px', opacity: '0.88', lineHeight: '1.7' }}
          >
            A family-owned ranch in the backcountry of Poway, CA — where horses come first, and everyone else is welcome
            along for the ride.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section aria-label="Our story" className="py-24 lg:py-32 px-6 lg:px-12" style={{ backgroundColor: '#f5f0e8' }}>
        <div className="max-w-[800px] mx-auto text-center">
          <div className="uppercase tracking-[0.15em] mb-6" style={{ fontSize: '12px', color: '#8a9e7b' }}>
            Our Story
          </div>
          <h2
            className="mb-8 leading-relaxed"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(32px,5vw,48px)',
              fontWeight: '400',
              fontStyle: 'italic',
              color: '#3b2314',
            }}
          >
            "We don't sell trail rides. We sell the memory of standing at the canyon's edge, wind in your hair, with
            nothing but open land ahead."
          </h2>
          <p style={{ fontSize: '18px', color: '#2c2c2c', lineHeight: '1.8', opacity: '0.85' }}>
            For over two decades, our family-owned ranch has been a sanctuary — for horses rescued from neglect, and for
            people seeking escape from the everyday. Here, in the rugged beauty of Poway's backcountry, we offer more
            than an activity. We offer solitude, connection, and the kind of peace that only comes from being on
            horseback with nowhere to be but right here.
          </p>
        </div>
      </section>

      {/* Photo strip */}
      <section aria-label="Life at the ranch" className="grid sm:grid-cols-3">
        <div
          role="img"
          aria-label="A girl in a white sweater smiles while holding the lead rope of a dark horse"
          className="h-[280px] bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/marketing/girl-leading-horse.jpg)' }}
        ></div>
        <div
          role="img"
          aria-label="A horse's muzzle dips into creek water among green reeds"
          className="h-[280px] bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/marketing/horse-drinking-creek.jpg)' }}
        ></div>
        <div
          role="img"
          aria-label="A woman stands at the arena rail beside two paint horses"
          className="h-[280px] bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/marketing/arena-rail-portrait-1.jpg)' }}
        ></div>
      </section>

      {/* Mission stats */}
      <section aria-label="Our impact" className="px-6 lg:px-12 py-16 lg:py-20" style={{ backgroundColor: '#3b2314' }}>
        <div className="max-w-[1100px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {missionStats.map((stat, i) => (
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
                {stat.value}
              </div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', letterSpacing: '0.05em' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What we do */}
      <section aria-label="What we do" className="px-6 lg:px-12 py-20 lg:py-28" style={{ backgroundColor: '#f5f0e8' }}>
        <div className="max-w-[800px] mx-auto text-center mb-16">
          <div className="uppercase tracking-[0.2em] mb-6" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            What We Do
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
            Three ways to be part of the ranch.
          </h2>
        </div>
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <Link
              key={i}
              href={pillar.href}
              className="block p-8 rounded-lg transition-all hover:shadow-lg"
              style={{ backgroundColor: '#edeae0', textDecoration: 'none' }}
            >
              <div className="uppercase tracking-[0.15em] mb-4" style={{ fontSize: '11px', color: '#8a9e7b' }}>
                {pillar.label}
              </div>
              <h3
                className="mb-4"
                style={{
                  fontFamily: 'var(--font-cormorant),serif',
                  fontSize: '26px',
                  fontWeight: '400',
                  color: '#3b2314',
                }}
              >
                {pillar.title}
              </h3>
              <p className="mb-6" style={{ fontSize: '15px', color: '#2c2c2c', lineHeight: '1.7', opacity: '0.85' }}>
                {pillar.description}
              </p>
              <span
                className="inline-flex items-center gap-2 hover:gap-3 transition-all"
                style={{ fontSize: '13px', color: '#c49a3c', letterSpacing: '0.1em', textTransform: 'uppercase' }}
              >
                Learn More <Icon name="tabler:arrow-right" className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Visit */}
      <section
        aria-label="Visit us"
        className="px-6 lg:px-12 py-20 lg:py-24 text-center"
        style={{ backgroundColor: '#3b2314' }}
      >
        <div className="max-w-[640px] mx-auto">
          <div className="uppercase tracking-[0.2em] mb-5" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Come See Us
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
            14875 Mina De Oro, Poway, CA 92064
          </h2>
          <p className="mb-10" style={{ fontSize: '16px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.8' }}>
            Mon–Fri: 9am – 5pm · Sat–Sun: 9am – 4pm
          </p>
          <Link
            href={BOOK_URL}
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
            Book Your Ride <Icon name="tabler:arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
