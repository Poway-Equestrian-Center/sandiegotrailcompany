import type { Metadata } from 'next';

import Icon from '~/components/common/Icon';
import JsonLd from '~/components/common/JsonLd';
import Link from '~/components/common/Link';
import { css } from '~/lib/css';
import { buildMetadata } from '~/lib/metadata';

const meta = {
  title: 'Bring Your Training Program to Poway Equestrian Center',
  description:
    'Poway Equestrian Center has room for experienced trainers and clinicians. Barn stalls, pipe corrals, and multiple riding areas available for your training program in Poway, CA.',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Trainer & Clinician Programs at Poway Equestrian Center',
  description:
    'Facility space for professional trainers and clinicians at Poway Equestrian Center, San Diego County — barn stalls, pipe corrals, and riding areas for training programs and clinics.',
  provider: { '@type': 'LocalBusiness', name: 'San Diego Trail Company', url: 'https://www.sandiegotrailcompany.com' },
  areaServed: { '@type': 'City', name: 'Poway', addressRegion: 'CA' },
};

const heroImg = '/images/sdtc/poway-ranch-aerial-grayscale.png';

const facts = [
  { value: '2', label: 'Established trainers on-site today' },
  { value: 'Multiple', label: 'Riding & training areas' },
  { value: 'Miles', label: 'Of direct trail access' },
  { value: 'Room', label: 'To grow your own clientele' },
];

const program = [
  {
    title: 'An active, established facility',
    description:
      'Our facility currently has one established English trainer and one established Western trainer. Because of the size and layout of the property, we have the ability to accommodate additional professional trainers and their clientele.',
    icon: 'tabler:building-estate',
  },
  {
    title: 'Barn stalls & pipe corrals',
    description: 'Barn stalls and pipe corrals are available, with opportunities for multiple client horses.',
    icon: 'tabler:home',
  },
  {
    title: 'Grow your own business',
    description:
      'Our goal is not to replace our existing trainers, but to expand the professional programs available at the facility while creating an environment where trainers can operate and grow their own businesses.',
    icon: 'tabler:trending-up',
  },
];

const clinicians = [
  { title: 'One-day & multi-day clinics', icon: 'tabler:calendar-event' },
  { title: 'Specialty discipline clinics', icon: 'tabler:award' },
  { title: 'Group & private instruction', icon: 'tabler:users' },
  { title: 'Recurring clinics & training days', icon: 'tabler:repeat' },
  { title: 'Educational equestrian programs', icon: 'tabler:school' },
];

export const metadata: Metadata = buildMetadata({ ...meta, path: '/ride-and-learn/train-with-us/' });

/** Ported from src/pages/ride-and-learn/train-with-us.astro. */
export default function Page() {
  return (
    <>
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section
        aria-label="Train with us hero"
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
            Ride & Learn
          </div>
          <h1
            className="text-white mb-6"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(38px,6vw,68px)',
              fontWeight: '300',
              lineHeight: '1.1',
              maxWidth: '800px',
            }}
          >
            Bring Your Training Program to Poway Equestrian Center
          </h1>
          <p
            className="text-white mb-8"
            style={{ fontSize: '18px', maxWidth: '580px', opacity: '0.88', lineHeight: '1.7' }}
          >
            Poway Equestrian Center is home to an active and diverse equestrian community, and we have room to grow. If
            you have an existing clientele and are looking for a facility to train horses, teach riders, board client
            horses, and host clinics, we would like to meet you.
          </p>
          <Link
            href="/contact/"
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
            Schedule a Facility Tour <Icon name="tabler:arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Quick facts */}
      <section
        aria-label="Facility facts"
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
                  fontSize: 'clamp(24px,3.5vw,36px)',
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

      {/* Your program */}
      <section aria-label="Your program, your clients" className="grid lg:grid-cols-2">
        <div
          role="img"
          aria-label="A dark horse walks alone toward the camera in the arena"
          className="h-[380px] lg:h-auto bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/marketing/solo-horse-arena.jpg)', minHeight: '400px' }}
        ></div>
        <div
          className="px-8 lg:px-16 xl:px-20 py-16 lg:py-20 flex flex-col justify-center"
          style={{ backgroundColor: '#f5f0e8' }}
        >
          <div className="uppercase tracking-[0.2em] mb-4" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            An Established Facility
          </div>
          <h2
            className="mb-5"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(28px,3.5vw,40px)',
              fontWeight: '400',
              color: '#3b2314',
              lineHeight: '1.2',
            }}
          >
            Your Program. Your Clients.
          </h2>
          <p
            style={{ fontSize: '16px', color: '#2c2c2c', lineHeight: '1.8', opacity: '0.85', maxWidth: '480px' }}
            className="mb-8"
          >
            Room to grow alongside our existing trainers, not in place of them. With multiple riding and training areas,
            extensive equestrian infrastructure, stall options, and direct trail access, Poway Equestrian Center
            provides an opportunity to run your program without having to build or maintain an entire facility
            independently.
          </p>
          <div className="space-y-6">
            {program.map((item, i) => (
              <div key={i} className="flex gap-4">
                <Icon name={item.icon} className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#c49a3c' }} />
                <div>
                  <h3
                    className="mb-1"
                    style={{
                      fontFamily: 'var(--font-cormorant),serif',
                      fontSize: '19px',
                      fontWeight: '400',
                      color: '#3b2314',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#2c2c2c', lineHeight: '1.7', opacity: '0.85' }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinicians welcome */}
      <section
        aria-label="Clinicians are welcome too"
        className="px-6 lg:px-12 py-20 lg:py-28"
        style={{ backgroundColor: '#edeae0' }}
      >
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="uppercase tracking-[0.2em] mb-6" style={{ fontSize: '11px', color: '#8a9e7b' }}>
              Clinicians Welcome
            </div>
            <h2
              className="mb-6"
              style={{
                fontFamily: 'var(--font-cormorant),serif',
                fontSize: 'clamp(28px,3.5vw,40px)',
                fontWeight: '400',
                color: '#3b2314',
                lineHeight: '1.2',
              }}
            >
              We're interested in developing relationships with professional clinicians looking for a San Diego
              location.
            </h2>
            <p style={{ fontSize: '16px', color: '#2c2c2c', lineHeight: '1.8', opacity: '0.85' }}>
              With multiple riding and training areas, extensive equestrian infrastructure, stall options, trail access,
              and a large ranch setting, we offer the opportunity to host programs without the overhead of an
              independent facility.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {clinicians.map((item, i) => (
              <div key={i} className="p-6 rounded-lg flex items-start gap-3" style={{ backgroundColor: '#f5f0e8' }}>
                <Icon name={item.icon} className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#c49a3c' }} />
                <span style={{ fontSize: '14px', color: '#3b2314', lineHeight: '1.5' }}>{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility grounds */}
      <section aria-label="Facility grounds" className="grid sm:grid-cols-2">
        <div
          role="img"
          aria-label="Backcountry trail access at Poway Equestrian Center"
          className="h-[320px] bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/sdtc/poway-backcountry-trail.png)' }}
        ></div>
        <div
          role="img"
          aria-label="Open training and riding space at Poway Equestrian Center"
          className="h-[320px] bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/sdtc/equine-assisted-growth.png)' }}
        ></div>
      </section>

      {/* CTA */}
      <section
        aria-label="Schedule a facility tour"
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
            Let's meet.
          </h2>
          <p className="mb-10" style={{ fontSize: '16px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.8' }}>
            Schedule a private facility tour and let's discuss what your program needs.
          </p>
          <Link
            href="/contact/"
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
            Schedule a Facility Tour <Icon name="tabler:arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
