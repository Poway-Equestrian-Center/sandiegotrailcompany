import { twMerge } from 'tailwind-merge';

import type { Headline as Props } from '~/types';

/** Port of ui/Headline.astro. Title, subtitle and tagline are HTML strings, as with set:html. */
export default function Headline({ title, subtitle, tagline, classes = {} }: Props) {
  const {
    container: containerClass = 'max-w-3xl',
    title: titleClass = 'text-3xl md:text-4xl ',
    subtitle: subtitleClass = 'text-xl',
  } = classes;

  if (!(title || subtitle || tagline)) return null;
  return (
    <div className={twMerge('mb-8 md:mx-auto md:mb-12 text-center', containerClass)}>
      {tagline && (
        <p
          className="text-xs sm:text-sm text-[#c49a3c] font-semibold tracking-[0.2em] uppercase mb-3"
          dangerouslySetInnerHTML={{ __html: tagline }}
        />
      )}
      {title && (
        <h2
          className={twMerge(
            'font-serif font-normal leading-snug tracking-tight text-[#3b2314] dark:text-white text-3xl md:text-4xl lg:text-5xl',
            titleClass
          )}
          dangerouslySetInnerHTML={{ __html: title }}
        />
      )}
      {subtitle && (
        <p
          className={twMerge(
            'mt-4 text-base md:text-lg text-[#2c2c2c]/85 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto',
            subtitleClass
          )}
          dangerouslySetInnerHTML={{ __html: subtitle }}
        />
      )}
    </div>
  );
}
