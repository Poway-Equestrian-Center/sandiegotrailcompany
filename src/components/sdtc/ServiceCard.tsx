import Icon from '~/components/common/Icon';
import Link from '~/components/common/Link';

export interface ServiceCardProps {
  service: {
    title: string;
    label: string;
    description: string;
    details: string[];
    href: string;
    image?: string | string[];
    video?: string;
  };
  flip?: boolean;
  shade?: boolean;
}

/** Port of src/components/sdtc/ServiceCard.astro. The carousel-fade keyframes live in globals.css. */
export default function ServiceCard({ service, flip = false, shade = false }: ServiceCardProps) {
  const images = service.image ? (Array.isArray(service.image) ? service.image : [service.image]) : [];
  const cycleSeconds = images.length * 4;

  return (
    <article aria-label={service.title} className={`grid lg:grid-cols-2 ${flip ? 'lg:grid-flow-dense' : ''}`}>
      <div
        role="img"
        aria-label={`${service.title} – ${service.video ? 'video' : images.length > 1 ? 'photo slideshow' : 'photo'}`}
        className={`relative h-[360px] lg:h-auto overflow-hidden ${flip ? 'lg:col-start-2' : ''}`}
        style={{ minHeight: '380px' }}
      >
        {service.video ? (
          <video
            aria-hidden="true"
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            src={service.video}
          />
        ) : images.length > 1 ? (
          images.map((src, i) => (
            <div
              key={i}
              className="carousel-fade absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${src})`,
                animationDuration: `${cycleSeconds}s`,
                animationDelay: `${-(i * 4)}s`,
              }}
            />
          ))
        ) : (
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${images[0]})` }} />
        )}
      </div>
      <div
        className={`px-8 lg:px-16 xl:px-20 py-16 lg:py-20 flex flex-col justify-center ${flip ? 'lg:col-start-1 lg:row-start-1' : ''}`}
        style={{ backgroundColor: shade ? '#edeae0' : '#f5f0e8' }}
      >
        <div className="uppercase tracking-[0.2em] mb-4" style={{ fontSize: '11px', color: '#8a9e7b' }}>
          {service.label}
        </div>
        <h3
          className="mb-5"
          style={{
            fontFamily: 'var(--font-cormorant),serif',
            fontSize: 'clamp(26px,3vw,38px)',
            fontWeight: 400,
            color: '#3b2314',
            lineHeight: 1.2,
          }}
        >
          {service.title}
        </h3>
        <p
          className="mb-8"
          style={{ fontSize: '16px', color: '#2c2c2c', lineHeight: 1.8, opacity: 0.85, maxWidth: '480px' }}
        >
          {service.description}
        </p>
        <ul className="mb-10 space-y-3">
          {service.details.map((d, i) => (
            <li key={i} className="flex items-center gap-3" style={{ fontSize: '15px', color: '#8a9e7b' }}>
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#c49a3c' }} />
              {d}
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
  );
}
