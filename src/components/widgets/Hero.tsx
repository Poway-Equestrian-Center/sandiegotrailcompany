import Image from '~/components/common/Image';
import Button from '~/components/ui/Button';
import type { CallToAction, ImageProps } from '~/types';

interface Props {
  title?: string;
  subtitle?: string;
  tagline?: string;
  actions?: CallToAction[];
  image?: ImageProps;
  id?: string;
}

const fade = 'intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade';

/** Port of widgets/Hero.astro (only the props this site passes: no slots, no bg). */
export default function Hero({ title, subtitle, tagline, actions, image, id }: Props) {
  return (
    <section className="relative md:-mt-19 not-prose" {...(id ? { id } : {})}>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="pt-0 md:pt-19 pointer-events-none"></div>
        <div className="py-12 md:py-20">
          <div className="text-center pb-10 md:pb-16 max-w-5xl mx-auto">
            {tagline && (
              <p
                className={`text-xs sm:text-sm text-[#c49a3c] font-semibold tracking-[0.2em] uppercase mb-4 ${fade}`}
                dangerouslySetInnerHTML={{ __html: tagline }}
              />
            )}
            {title && (
              <h1
                className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-normal leading-tight md:leading-none tracking-tight mb-6 text-[#3b2314] dark:text-gray-100 ${fade}`}
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}
            <div className="max-w-3xl mx-auto">
              {subtitle && (
                <p
                  className={`text-lg md:text-xl text-[#2c2c2c]/85 dark:text-slate-300 leading-relaxed mb-8 ${fade}`}
                  dangerouslySetInnerHTML={{ __html: subtitle }}
                />
              )}
              {actions && actions.length > 0 && (
                <div
                  className={`max-w-xs sm:max-w-md m-auto flex flex-nowrap flex-col sm:flex-row sm:justify-center gap-4 ${fade}`}
                >
                  {actions.map((action, i) => (
                    <div key={i} className="flex w-full sm:w-auto">
                      <Button {...action} class="w-full sm:mb-0" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="intersect-once intersect-no-queue intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade">
            {image && (
              <div className="relative m-auto max-w-5xl">
                <Image
                  className="mx-auto rounded-md w-full"
                  sizes="(max-width: 767px) 400px, (max-width: 1023px) 768px, (max-width: 2039px) 1024px, 2040px"
                  loading="eager"
                  fetchPriority="high"
                  width={1024}
                  height={576}
                  src={image.src}
                  alt={image.alt ?? ''}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
