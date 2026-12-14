import type { Metadata } from 'next';

import Icon from '~/components/common/Icon';
import JsonLd from '~/components/common/JsonLd';
import Link from '~/components/common/Link';
import { css } from '~/lib/css';
import { buildMetadata } from '~/lib/metadata';

const BOOK_URL = 'https://fareharbor.com/embeds/book/powaytrailcompany/items/';

const meta = {
  title: 'Ride & Learn – Trail Rides, Horse Lessons, Kids Camps & Equus Coaching',
  description:
    'Book guided canyon trail rides, private horse riding lessons, youth ranch camps, and Equus coaching in Poway, CA. Small groups, experienced guides, all skill levels welcome.',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Ride & Learn – San Diego Trail Company',
  description: 'Guided horseback trail rides, riding lessons, kids camps, and equine coaching in Poway, CA.',
  provider: { '@type': 'LocalBusiness', name: 'San Diego Trail Company', url: 'https://www.sandiegotrailcompany.com' },
  areaServed: { '@type': 'City', name: 'Poway', addressRegion: 'CA' },
};

const kidsCampPhotos = [
  '/images/marketing/kids-camp-carousel/kids-camp-1.jpg',
  '/images/marketing/kids-camp-carousel/kids-camp-2.jpg',
  '/images/marketing/kids-camp-carousel/kids-camp-3.jpg',
  '/images/marketing/kids-camp-carousel/kids-camp-4.jpg',
  '/images/marketing/kids-camp-carousel/kids-camp-5.jpg',
];
const kidsCampCycleSeconds = kidsCampPhotos.length * 4;

type ServiceMedia =
  | { type: 'video'; src: string; objectPosition?: string }
  | { type: 'image'; src: string; objectPosition?: string }
  | { type: 'carousel'; images: string[] };

type Service = {
  id: string;
  label: string;
  title: string;
  description: string;
  details: string[];
  href: string;
  media: ServiceMedia;
};

const services: Service[] = [
  {
    id: 'trail-riding',
    label: 'Trail & Scenic Riding',
    title: 'Canyon Trail Rides',
    description:
      'Our signature backcountry trail rides wind through the golden hills and chaparral canyons of Poway. Small groups of six or fewer, led by experienced guides who know every ridge and ravine.',
    details: ['1–2 hour ride options', 'Groups of 6 or fewer', 'All equipment provided', 'Ages 7+'],
    href: '/ride-and-learn/horseback-riding/',
    media: { type: 'video', src: '/videos/canyon-trail-rides.mp4', objectPosition: 'top' },
  },
  {
    id: 'lessons',
    label: 'Horse Lessons',
    title: 'Riding Lessons for All Levels',
    description:
      "Private and small-group lessons taught by certified instructors. Whether you've never touched a stirrup or you're working on advanced horsemanship, we meet you where you are.",
    details: ['Private & group formats', 'All skill levels welcome', 'Ongoing programs available'],
    href: '/ride-and-learn/horseback-riding/',
    media: { type: 'video', src: '/videos/for-all-ages.mp4', objectPosition: 'top' },
  },
  {
    id: 'kids-camps',
    label: 'Kids Summer Camp',
    title: 'Ranch Camp for Young Riders',
    description:
      "A weekday summer program where kids learn riding, animal care, and trail safety — all in the fresh air of the Poway backcountry. A formative experience they'll carry for life.",
    details: [
      'Weekdays, 8:00 AM - 1:00 PM',
      'June 1 through end of July',
      'Animal care & horsemanship',
      'Extended care available until 3:00 PM',
    ],
    href: '/ride-and-learn/kids-camps/',
    media: { type: 'carousel', images: kidsCampPhotos },
  },
  {
    id: 'equus-coaching',
    label: 'Equus Coaching',
    title: 'Equine-Assisted Personal Growth',
    description:
      'Horses are extraordinary mirrors of human emotion. Our Equus coaching sessions use the horse-human relationship to unlock deeper self-awareness, leadership, and emotional resilience.',
    details: [
      'Individual & group sessions',
      'No riding experience required',
      'Certified Equus coach',
      'Corporate & personal programs',
    ],
    href: '/ride-and-learn/equus-coaching/',
    media: { type: 'image', src: '/images/sdtc/equine-assisted-growth.png' },
  },
];

export const metadata: Metadata = buildMetadata({ ...meta, path: '/ride-and-learn/' });

/** Ported from src/pages/ride-and-learn.astro. */
export default function Page() {
  return (
    <>
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section
        aria-label="Ride and Learn hero"
        className="relative flex items-end overflow-hidden"
        style={{ height: '80vh', minHeight: '560px' }}
      >
        <video
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/ride-and-learn-hero.mp4"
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
            Ride & Learn
          </h1>
          <p
            className="text-white mb-8"
            style={{ fontSize: '18px', maxWidth: '520px', opacity: '0.88', lineHeight: '1.7' }}
          >
            Hands-on equine experiences for individuals, families, and riders of every level — from first-timer trail
            rides to deep personal growth through horsemanship.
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
            Book an Experience <Icon name="tabler:arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Intro */}
      <section
        aria-label="About Ride and Learn"
        className="px-6 lg:px-12 py-20 lg:py-28"
        style={{ backgroundColor: '#f5f0e8' }}
      >
        <div className="max-w-[800px] mx-auto text-center">
          <div className="uppercase tracking-[0.2em] mb-6" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            The Ranch Experience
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
            More than a ride. A relationship with the land.
          </h2>
          <p style={{ fontSize: '18px', color: '#2c2c2c', lineHeight: '1.8', opacity: '0.85' }}>
            Everything we offer under Ride & Learn is rooted in one belief: the best way to understand a horse is to
            meet it on its own terms. Our programs range from scenic canyon trail rides to structured lessons, youth
            camps, and equine-assisted coaching — all designed to deepen the connection between rider and animal.
          </p>
        </div>
      </section>

      {/* Service cards — alternating layout */}
      <section aria-label="Ride and Learn services" style={{ backgroundColor: '#f5f0e8' }}>
        {services.map((service, index) => (
          <article
            key={index}
            aria-label={service.title}
            className={`grid lg:grid-cols-2 ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
          >
            <div
              className={`relative h-[380px] lg:h-auto overflow-hidden ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}
              style={{ minHeight: '400px' }}
            >
              {service.media.type === 'video' && (
                <video
                  aria-hidden="true"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                  style={css(`object-position:${service.media.objectPosition || 'center'};`)}
                  src={service.media.src}
                />
              )}
              {service.media.type === 'image' && (
                <div
                  role="img"
                  aria-label={`${service.title} – scenic photo`}
                  className="absolute inset-0 bg-cover bg-center"
                  style={css(`background-image:url(${service.media.src});`)}
                />
              )}
              {service.media.type === 'carousel' && (
                <div role="img" aria-label={`${service.title} – photo slideshow`} className="absolute inset-0">
                  {service.media.images.map((src, i) => (
                    <div
                      key={i}
                      className="carousel-fade absolute inset-0 bg-cover bg-center"
                      style={css(
                        `background-image:url(${src});animation-duration:${kidsCampCycleSeconds}s;animation-delay:${-(i * 4)}s;`
                      )}
                    />
                  ))}
                </div>
              )}
            </div>
            <div
              className={`px-8 lg:px-16 xl:px-20 py-16 lg:py-20 flex flex-col justify-center ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}
              style={css(`background-color:${index % 2 === 0 ? '#f5f0e8' : '#edeae0'};`)}
            >
              <div className="uppercase tracking-[0.2em] mb-4" style={{ fontSize: '11px', color: '#8a9e7b' }}>
                {service.label}
              </div>
              <h3
                className="mb-5"
                style={{
                  fontFamily: 'var(--font-cormorant),serif',
                  fontSize: 'clamp(28px,3.5vw,40px)',
                  fontWeight: '400',
                  color: '#3b2314',
                  lineHeight: '1.2',
                }}
              >
                {service.title}
              </h3>
              <p
                style={{ fontSize: '16px', color: '#2c2c2c', lineHeight: '1.8', opacity: '0.85', maxWidth: '480px' }}
                className="mb-8"
              >
                {service.description}
              </p>
              <ul className="mb-10 space-y-3">
                {service.details.map((detail, i) => (
                  <li key={i} className="flex items-center gap-3" style={{ fontSize: '15px', color: '#8a9e7b' }}>
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#c49a3c' }} />
                    {detail}
                  </li>
                ))}
              </ul>
              <Link
                href={service.href}
                className="inline-flex items-center gap-2 hover:gap-3 transition-all"
                style={{
                  fontSize: '13px',
                  color: '#c49a3c',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                Learn More <Icon name="tabler:arrow-right" className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </section>

      {/* Cross-sell */}
      <section
        aria-label="Cross promotion – Stay and Celebrate"
        className="px-6 lg:px-12 py-20 lg:py-24 text-center"
        style={{ backgroundColor: '#3b2314' }}
      >
        <div className="max-w-[640px] mx-auto">
          <div className="uppercase tracking-[0.2em] mb-5" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Stay Longer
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
            Add a ranch stay to your riding experience.
          </h2>
          <p className="mb-10" style={{ fontSize: '16px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.8' }}>
            Wake up to horses at your fence line. Our Stay & Celebrate packages let you combine a trail ride with an
            overnight Airbnb ranch-style vacation home stay, or full dude ranch experience.
          </p>
          <Link
            href="/stay-and-celebrate/"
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
            Explore Stay & Celebrate <Icon name="tabler:arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
