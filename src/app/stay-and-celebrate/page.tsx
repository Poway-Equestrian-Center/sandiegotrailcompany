import type { Metadata } from 'next';

import Icon from '~/components/common/Icon';
import JsonLd from '~/components/common/JsonLd';
import Link from '~/components/common/Link';
import { buildMetadata } from '~/lib/metadata';

import ServiceCard from '~/components/sdtc/ServiceCard';

const BOOK_URL = '/contact/';

const meta = {
  title: 'Stay & Celebrate – Ranch Stays, Birthday Parties, Weddings & Events in Poway, CA',
  description:
    'Book ranch-style vacation home stays, dude ranch experiences, kids birthday parties, country weddings, and corporate team-building retreats at San Diego Trail Company in Poway, CA.',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Stay & Celebrate – San Diego Trail Company',
  description: 'Ranch stays, birthday parties, weddings, and team-building events in Poway, CA.',
  provider: { '@type': 'LocalBusiness', name: 'San Diego Trail Company', url: 'https://www.sandiegotrailcompany.com' },
  areaServed: { '@type': 'City', name: 'Poway', addressRegion: 'CA' },
};

const airbnbPhotos = [
  '/images/marketing/airbnb-carousel/airbnb-1.jpg',
  '/images/marketing/airbnb-carousel/airbnb-2.jpg',
  '/images/marketing/airbnb-carousel/airbnb-3.jpg',
  '/images/marketing/airbnb-carousel/airbnb-4.jpg',
  '/images/marketing/airbnb-carousel/airbnb-5.jpg',
  '/images/marketing/airbnb-carousel/airbnb-6.jpg',
  '/images/marketing/airbnb-carousel/airbnb-7.jpg',
];

const weddingPhotos = [
  '/images/marketing/wedding-carousel/wedding-1.jpg',
  '/images/marketing/wedding-carousel/wedding-2.jpg',
  '/images/marketing/wedding-carousel/wedding-3.jpg',
  '/images/marketing/wedding-carousel/wedding-4.jpg',
  '/images/marketing/wedding-carousel/wedding-5.jpg',
];

const hospitality = [
  {
    id: 'airbnb',
    label: 'Airbnb Ranch',
    title: 'Rustic Ranch Home Stays',
    description:
      'Sleep surrounded by open land. Our Airbnb ranch accommodations offer cozy, character-filled rooms steps away from the stables — the perfect base for a backcountry getaway.',
    details: [
      'Private ranch-house rooms',
      'Panoramic canyon views',
      'Morning horse-feeding access',
      'Couples & family rates',
    ],
    href: '/contact/',
    image: airbnbPhotos,
  },
  {
    id: 'birthday',
    label: 'Kids Birthday Party',
    title: 'Pony Rides & Ranch Parties',
    description:
      "Give your child a birthday they'll talk about for years. Pony rides, themed ranch games, and wide open space make for an unforgettable celebration that no indoor venue can match.",
    details: ['Pony ride stations', 'Themed ranch decorations', 'Up to 30 guests', 'Weekends available'],
    href: '/stay-and-celebrate/kids-birthday-party/',
    video: '/videos/kids-birthday-party.mp4',
  },
  {
    id: 'dude-ranch',
    label: 'Dude Ranch',
    title: 'The Full Cowboy Experience',
    description:
      'The ultimate immersive stay. Our dude ranch package wraps guided trail rides, authentic Western meals, and barn life into a single unforgettable package for guests who want it all.',
    details: [
      'Multi-day immersive stays',
      'Trail rides included',
      'Western meals & activities',
      'Private groups & families',
    ],
    href: '/stay-and-celebrate/ranch-experience/',
    image: '/images/sdtc/full-cowboy-experience.jpg',
  },
];

const events = [
  {
    id: 'wedding',
    label: 'Ranch Wedding',
    title: 'Country Weddings Under Open Sky',
    description:
      'Exchange vows where the canyon meets the horizon. Our rustic ranch setting provides the backdrop for intimate country-style weddings — no artificial decor needed when nature does the work.',
    details: [
      'Ceremony & reception space',
      'Up to 150 guests',
      'Catering & vendor coordination',
      'Sunset golden-hour timing',
    ],
    href: '/contact/',
    image: weddingPhotos,
  },
  {
    id: 'teambuilding',
    label: 'Team Building & Corporate',
    title: 'Horse-Powered Leadership Retreats',
    description:
      "Horses don't respond to titles — they respond to presence. Our corporate retreat programs use equine-assisted activities to build communication, trust, and leadership in teams of every size.",
    details: [
      'Half-day & full-day programs',
      'Facilitated debrief sessions',
      'Custom group activities',
      'Up to 40 participants',
    ],
    href: '/stay-and-celebrate/corporate-retreats/',
    image: '/images/sdtc/leadership-retreats.jpg',
  },
];

export const metadata: Metadata = buildMetadata({ ...meta, path: '/stay-and-celebrate/' });

/** Ported from src/pages/stay-and-celebrate.astro. */
export default function Page() {
  return (
    <>
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section
        aria-label="Stay and Celebrate hero"
        className="relative flex items-end"
        style={{ height: '80vh', minHeight: '560px' }}
      >
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <video
            src="/videos/stay-hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          ></video>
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
            Stay & Celebrate
          </h1>
          <p
            className="text-white mb-8"
            style={{ fontSize: '18px', maxWidth: '520px', opacity: '0.88', lineHeight: '1.7' }}
          >
            Ranch hospitality that matches the magic of the land. From ranch stays and kids' birthday parties to elegant
            country weddings and team retreats — celebrate life's moments in open air.
          </p>
          <Link
            href={BOOK_URL}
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
            Inquire About Availability <Icon name="tabler:arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Hospitality intro */}
      <section
        aria-label="Ranch hospitality and getaways"
        className="px-6 lg:px-12 py-20 lg:py-28"
        style={{ backgroundColor: '#f5f0e8' }}
      >
        <div className="max-w-[800px] mx-auto text-center">
          <div className="uppercase tracking-[0.2em] mb-6" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Hospitality & Getaways
          </div>
          <h2
            className="mb-8"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(32px,4vw,48px)',
              fontWeight: '400',
              color: '#3b2314',
              lineHeight: '1.25',
            }}
          >
            Wake up where the horses graze.
          </h2>
          <p style={{ fontSize: '18px', color: '#2c2c2c', lineHeight: '1.8', opacity: '0.85' }}>
            Our ranch accommodations include a ranch-style vacation home, kids' birthday parties, and full dude-ranch
            immersion. Every option puts you at the heart of the Poway backcountry, moments from the trail.
          </p>
        </div>
      </section>

      {/* Hospitality cards */}
      <section aria-label="Hospitality options" style={{ backgroundColor: '#f5f0e8' }}>
        {hospitality.map((s, i) => (
          <ServiceCard key={i} service={s} flip={i % 2 === 1} shade={i % 2 === 0} />
        ))}
      </section>

      {/* Events divider */}
      <section
        aria-label="Events and gatherings introduction"
        className="px-6 lg:px-12 py-20 lg:py-24"
        style={{ backgroundColor: '#3b2314' }}
      >
        <div className="max-w-[800px] mx-auto text-center">
          <div className="uppercase tracking-[0.2em] mb-6" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Events & Gatherings
          </div>
          <h2
            className="text-white mb-6"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(32px,4vw,52px)',
              fontWeight: '300',
              lineHeight: '1.2',
            }}
          >
            The ranch as your venue.
          </h2>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.8' }}>
            No ballroom compares. Whether you're celebrating a child's birthday, saying your vows at sunset, or building
            your team through shared experience — the land sets a stage nothing else can replicate.
          </p>
        </div>
      </section>

      {/* Events cards */}
      <section aria-label="Event options" style={{ backgroundColor: '#f5f0e8' }}>
        {events.map((s, i) => (
          <ServiceCard key={i} service={s} flip={i % 2 === 0} shade={i % 2 === 1} />
        ))}
      </section>

      {/* Photo strip */}
      <section aria-label="Ranch home highlights" className="grid sm:grid-cols-2">
        <div
          role="img"
          aria-label="Backyard pool and attached round hot tub framed by wood pergolas"
          className="h-[320px] bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/marketing/pool-hot-tub-pergolas.jpg)' }}
        ></div>
        <div
          role="img"
          aria-label="Kitchen with granite counters, stainless appliances, and white cabinetry"
          className="h-[320px] bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/marketing/kitchen-granite-main.jpg)' }}
        ></div>
      </section>

      {/* Cross-sell */}
      <section
        aria-label="Cross promotion – Ride and Learn"
        className="px-6 lg:px-12 py-20 lg:py-24 text-center"
        style={{ backgroundColor: '#8a9e7b' }}
      >
        <div className="max-w-[640px] mx-auto">
          <div className="uppercase tracking-[0.2em] mb-5" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)' }}>
            Add to Your Stay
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
            Want to add a ride to your stay?
          </h2>
          <p className="mb-10" style={{ fontSize: '16px', color: 'rgba(255,255,255,0.85)', lineHeight: '1.8' }}>
            Any stay can be paired with a guided trail ride, riding lesson, or Equus coaching session. Our Ride & Learn
            experiences are the perfect complement to an overnight at the ranch.
          </p>
          <Link
            href="/ride-and-learn/"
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
            Explore Ride & Learn <Icon name="tabler:arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
