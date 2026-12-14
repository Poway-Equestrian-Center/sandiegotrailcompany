import type { Metadata } from 'next';

import Icon from '~/components/common/Icon';
import JsonLd from '~/components/common/JsonLd';
import Link from '~/components/common/Link';
import { buildMetadata } from '~/lib/metadata';

const meta = {
  title: 'Equus Coaching in San Diego – Equine-Assisted Personal Growth in Poway, CA',
  description:
    'Equus coaching in Poway, CA. Equine-assisted sessions for self-awareness, leadership, and emotional resilience — for individuals, groups, and corporate teams. No riding experience required.',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Equus Coaching – San Diego Trail Company',
  description:
    'Equine-assisted coaching for personal growth, leadership, and emotional resilience in Poway, San Diego County. No riding experience required.',
  provider: { '@type': 'LocalBusiness', name: 'San Diego Trail Company', url: 'https://www.sandiegotrailcompany.com' },
  areaServed: { '@type': 'City', name: 'Poway', addressRegion: 'CA' },
};

const facts = [
  { value: '0', label: 'Riding experience required' },
  { value: '100%', label: 'Ground-based sessions' },
  { value: '1-on-1', label: 'Groups & corporate formats' },
  { value: 'Certified', label: 'Equus coach' },
];

const whatItIs = [
  {
    title: 'The horse reads the room',
    description:
      'Horses are prey animals, exquisitely tuned to intention and inconsistency. When your words and your body disagree, the horse responds to the body — and that gap becomes something you can finally see and work with.',
    icon: 'tabler:eye',
  },
  {
    title: 'Guided by a certified coach',
    description:
      'Sessions are led by a certified Equus coach who frames the exercise, reads the interaction alongside you, and helps you translate what happened in the arena into what happens in your life.',
    icon: 'tabler:compass',
  },
  {
    title: 'Feet on the ground',
    description:
      'All work is done from the ground. You will not be asked to ride, and there is nothing to master. The horse is a partner in the conversation, not equipment to operate.',
    icon: 'tabler:shoe',
  },
];

const sessionSteps = [
  {
    title: 'Arrive and set an intention',
    description:
      'We start away from the horses with a short conversation about what you want to look at — a decision, a pattern, a relationship, a role you are stepping into.',
    icon: 'tabler:message-circle',
  },
  {
    title: 'Meet the horse',
    description:
      'You enter the arena and simply be with the horse. No agenda at first. Most people notice the animal responding to something in them before a single exercise begins.',
    icon: 'tabler:horse',
  },
  {
    title: 'Work the exercise',
    description:
      'Your coach introduces a simple task — inviting the horse to follow, asking it to move, holding a boundary. How the horse answers tells you something true about how you are showing up.',
    icon: 'tabler:target-arrow',
  },
  {
    title: 'Make it portable',
    description:
      'We close by naming what surfaced and translating it into something you can actually use on Monday morning.',
    icon: 'tabler:notebook',
  },
];

const whoFor = [
  {
    title: 'Individuals',
    description:
      'People navigating a transition, a hard decision, burnout, or a pattern they keep running into. One-to-one sessions, entirely private.',
    icon: 'tabler:user',
  },
  {
    title: 'Groups & families',
    description:
      'Small-group sessions that surface how people communicate with each other — often faster and more honestly than a conversation around a table would.',
    icon: 'tabler:users',
  },
  {
    title: 'Corporate & leadership teams',
    description:
      'Leadership, trust, and communication work for teams. Horses do not care about job titles, which is precisely what makes the exercise useful.',
    icon: 'tabler:briefcase',
  },
];

const faqs = [
  {
    q: 'Do I need riding experience?',
    a: 'None at all. Equus coaching is done entirely from the ground and involves no riding. Many participants have never been near a horse before their first session.',
  },
  {
    q: 'Is this therapy?',
    a: 'No. Equus coaching is a coaching practice focused on self-awareness, leadership, and communication — it is not psychotherapy and is not a substitute for mental health treatment.',
  },
  {
    q: 'What if I am nervous around horses?',
    a: 'That is a perfectly good starting point, and often a productive one. Your coach controls the pace entirely, and nothing happens until you are ready for it.',
  },
  {
    q: 'How long is a session?',
    a: 'Sessions are scheduled individually around your goals and whether you are coming alone, as a group, or with a team. Get in touch and we will build the right format with you.',
  },
  {
    q: 'Can you run this for our company?',
    a: 'Yes. We run corporate and leadership programs for teams, and can combine a coaching session with a guided trail ride or a full ranch day.',
  },
  {
    q: 'What should I wear?',
    a: 'Closed-toe shoes and clothes you do not mind getting dusty. You will be standing on arena footing, outdoors, so dress for the weather and bring water.',
  },
];

export const metadata: Metadata = buildMetadata({ ...meta, path: '/ride-and-learn/equus-coaching/' });

/** Ported from src/pages/ride-and-learn/equus-coaching.astro. */
export default function Page() {
  return (
    <>
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section
        aria-label="Equus coaching hero"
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
          src="/videos/equus-training.mp4"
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
              maxWidth: '720px',
            }}
          >
            Equine-Assisted Personal Growth
          </h1>
          <p
            className="text-white mb-8"
            style={{ fontSize: '18px', maxWidth: '560px', opacity: '0.88', lineHeight: '1.7' }}
          >
            Horses are extraordinary mirrors of human emotion. They respond to what you are actually feeling rather than
            what you are presenting — which makes them remarkable partners for the work of understanding yourself.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center justify-center gap-2 rounded-full transition-all hover:brightness-110"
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
              Inquire About a Session <Icon name="tabler:arrow-right" className="w-4 h-4" />
            </Link>
            <Link
              href="/ride-and-learn/"
              className="inline-flex items-center justify-center rounded-full border-2 transition-all hover:bg-white/10"
              style={{
                borderColor: 'rgba(255,255,255,0.6)',
                color: '#ffffff',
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
              See All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section
        aria-label="Equus coaching facts"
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

      {/* What Equus coaching is */}
      <section aria-label="What Equus coaching is" className="grid lg:grid-cols-2">
        <div
          role="img"
          aria-label="Silhouette of a solo rider in the arena at dusk"
          className="h-[380px] lg:h-auto bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/marketing/sunset-arena-silhouette.jpg)', minHeight: '400px' }}
        ></div>
        <div
          className="px-8 lg:px-16 xl:px-20 py-16 lg:py-20 flex flex-col justify-center"
          style={{ backgroundColor: '#f5f0e8' }}
        >
          <div className="uppercase tracking-[0.2em] mb-4" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            What Equus Coaching Is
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
            Groundwork for the mind.
          </h2>
          <p
            style={{ fontSize: '16px', color: '#2c2c2c', lineHeight: '1.8', opacity: '0.85', maxWidth: '480px' }}
            className="mb-8"
          >
            No riding, no prior horse experience, no performance to get right.
          </p>
          <div className="space-y-6">
            {whatItIs.map((item, i) => (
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

      {/* How a session works */}
      <section
        aria-label="How a session works"
        className="px-6 lg:px-12 py-20 lg:py-28"
        style={{ backgroundColor: '#edeae0' }}
      >
        <div className="max-w-[800px] mx-auto text-center mb-16">
          <div className="uppercase tracking-[0.2em] mb-6" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            How a Session Works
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
            Four steps, one arena, no script.
          </h2>
        </div>
        <div className="max-w-[1200px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sessionSteps.map((step, index) => (
            <div key={index} className="p-6 rounded-lg" style={{ backgroundColor: '#f5f0e8' }}>
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="flex items-center justify-center rounded-full flex-shrink-0"
                  style={{
                    width: '32px',
                    height: '32px',
                    backgroundColor: '#c49a3c',
                    color: '#3b2314',
                    fontFamily: 'var(--font-cormorant),serif',
                    fontSize: '16px',
                    fontWeight: '600',
                  }}
                >
                  {index + 1}
                </span>
                <Icon name={step.icon} className="w-5 h-5" style={{ color: '#8a9e7b' }} />
              </div>
              <h3
                className="mb-2"
                style={{
                  fontFamily: 'var(--font-cormorant),serif',
                  fontSize: '19px',
                  fontWeight: '400',
                  color: '#3b2314',
                }}
              >
                {step.title}
              </h3>
              <p style={{ fontSize: '14px', color: '#2c2c2c', lineHeight: '1.7', opacity: '0.85' }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who it's for */}
      <section aria-label="Who Equus coaching is for" className="grid lg:grid-cols-2">
        <div
          role="img"
          aria-label="A dark horse walks alone toward the camera in the arena"
          className="h-[380px] lg:h-auto bg-cover bg-center lg:col-start-2"
          style={{ backgroundImage: 'url(/images/marketing/solo-horse-arena.jpg)', minHeight: '400px' }}
        ></div>
        <div
          className="px-8 lg:px-16 xl:px-20 py-16 lg:py-20 flex flex-col justify-center lg:col-start-1 lg:row-start-1"
          style={{ backgroundColor: '#f5f0e8' }}
        >
          <div className="uppercase tracking-[0.2em] mb-4" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Who It's For
          </div>
          <h2
            className="mb-8"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(28px,3.5vw,40px)',
              fontWeight: '400',
              color: '#3b2314',
              lineHeight: '1.2',
            }}
          >
            Anyone ready to see themselves clearly.
          </h2>
          <div className="space-y-6">
            {whoFor.map((item, i) => (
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

      {/* FAQ */}
      <section
        aria-label="Equus coaching questions"
        className="px-6 lg:px-12 py-20 lg:py-28"
        style={{ backgroundColor: '#3b2314' }}
      >
        <div className="max-w-[800px] mx-auto text-center mb-14">
          <div className="uppercase tracking-[0.2em] mb-6" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Questions
          </div>
          <h2
            className="text-white"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(28px,4vw,44px)',
              fontWeight: '300',
              lineHeight: '1.2',
            }}
          >
            What people ask before booking a first session.
          </h2>
        </div>
        <div className="max-w-[900px] mx-auto grid sm:grid-cols-2 gap-8">
          {faqs.map((item, i) => (
            <div key={i}>
              <h3
                className="mb-2"
                style={{
                  fontFamily: 'var(--font-cormorant),serif',
                  fontSize: '19px',
                  fontWeight: '400',
                  color: '#c49a3c',
                }}
              >
                {item.q}
              </h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.7' }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        aria-label="Inquire about a session"
        className="px-6 lg:px-12 py-20 lg:py-24 text-center"
        style={{ backgroundColor: '#f5f0e8' }}
      >
        <div className="max-w-[640px] mx-auto">
          <div className="uppercase tracking-[0.2em] mb-5" style={{ fontSize: '11px', color: '#8a9e7b' }}>
            Start the Conversation
          </div>
          <h2
            className="mb-6"
            style={{
              fontFamily: 'var(--font-cormorant),serif',
              fontSize: 'clamp(28px,4vw,44px)',
              fontWeight: '400',
              color: '#3b2314',
              lineHeight: '1.2',
            }}
          >
            Curious what a horse would notice about you?
          </h2>
          <p className="mb-10" style={{ fontSize: '16px', color: '#2c2c2c', lineHeight: '1.8', opacity: '0.8' }}>
            Tell us what you're working on and we'll build a session around it.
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
            Inquire About a Session <Icon name="tabler:arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
