import clsx from 'clsx';
import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

import type { Widget } from '~/types';

interface Props extends Widget {
  containerClass?: string;
  as?: 'section' | 'div' | 'article' | 'aside' | 'header' | 'footer';
  children?: ReactNode;
}

/** Port of ui/WidgetWrapper.astro. */
export default function WidgetWrapper({
  id,
  isDark = false,
  containerClass = '',
  bg,
  as: WrapperTag = 'section',
  children,
}: Props) {
  return (
    <WrapperTag className="relative not-prose scroll-mt-[72px]" {...(id ? { id } : {})}>
      <div className="absolute inset-0 pointer-events-none -z-[1]" aria-hidden="true">
        {bg ? (
          <div dangerouslySetInnerHTML={{ __html: bg }} />
        ) : (
          <div className={clsx('absolute inset-0', { 'bg-dark dark:bg-transparent': isDark })} />
        )}
      </div>
      <div
        className={clsx(
          twMerge(
            'relative mx-auto max-w-7xl px-4 md:px-6 py-12 md:py-16 lg:py-20 text-default intersect-once intersect-quarter intersect-no-queue motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade',
            containerClass
          ),
          { dark: isDark }
        )}
      >
        {children}
      </div>
    </WrapperTag>
  );
}
