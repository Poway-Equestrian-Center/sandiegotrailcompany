import Button from '~/components/ui/Button';
import type { CallToAction } from '~/types';

interface Props {
  title?: string;
  subtitle?: string;
  tagline?: string;
  callToAction?: CallToAction;
  callToAction2?: CallToAction;
}

const fade = 'intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade';

/** Port of widgets/HeroText.astro. */
export default function HeroText({ title, subtitle, tagline, callToAction, callToAction2 }: Props) {
  return (
    <section className="relative md:-mt-[76px] not-prose">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="pt-0 md:pt-[76px] pointer-events-none"></div>
        <div className="py-12 md:py-20 pb-8 md:pb-8">
          <div className="text-center max-w-5xl mx-auto">
            {tagline && (
              <p
                className={`text-base text-secondary dark:text-blue-200 font-bold tracking-wide uppercase ${fade}`}
                dangerouslySetInnerHTML={{ __html: tagline }}
              />
            )}
            {title && (
              <h1
                className={`text-5xl md:text-6xl font-bold leading-tighter tracking-tighter mb-4 font-heading dark:text-gray-200 ${fade}`}
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}
            <div className="max-w-3xl mx-auto">
              {subtitle && (
                <p
                  className={`text-xl text-muted mb-6 dark:text-slate-300 ${fade}`}
                  dangerouslySetInnerHTML={{ __html: subtitle }}
                />
              )}
              <div
                className={`max-w-xs sm:max-w-md m-auto flex flex-nowrap flex-col sm:flex-row sm:justify-center gap-4 ${fade}`}
              >
                {callToAction && (
                  <div className="flex w-full sm:w-auto">
                    <Button variant="primary" {...callToAction} />
                  </div>
                )}
                {callToAction2 && (
                  <div className="flex w-full sm:w-auto">
                    <Button {...callToAction2} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
