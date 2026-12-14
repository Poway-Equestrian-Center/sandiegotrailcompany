import clsx from 'clsx';

import Image from '~/components/common/Image';
import Headline from '~/components/ui/Headline';
import Timeline from '~/components/ui/Timeline';
import WidgetWrapper from '~/components/ui/WidgetWrapper';
import type { Headline as HeadlineProps, ImageProps, Item, Widget } from '~/types';

interface Props extends Omit<HeadlineProps, 'classes'>, Widget {
  items?: Item[];
  image?: ImageProps;
  isReversed?: boolean;
}

/** Port of widgets/Steps.astro. */
export default function Steps({
  title,
  subtitle,
  tagline,
  items = [],
  image,
  isReversed = false,
  id,
  isDark = false,
  classes = {},
  bg,
}: Props) {
  return (
    <WidgetWrapper id={id} isDark={isDark} containerClass={`max-w-5xl ${classes?.container ?? ''}`} bg={bg}>
      <div
        className={clsx(
          'flex flex-col gap-8 md:gap-12',
          { 'md:flex-row-reverse': isReversed },
          { 'md:flex-row': image }
        )}
      >
        <div className={clsx('md:py-4 md:self-center', { 'md:basis-1/2': image }, { 'w-full': !image })}>
          <Headline
            title={title}
            subtitle={subtitle}
            tagline={tagline}
            classes={{
              container: 'text-left rtl:text-right',
              title: 'text-3xl lg:text-4xl',
              ...((classes?.headline as Record<string, string>) ?? {}),
            }}
          />
          <Timeline items={items} classes={classes?.items as Record<string, string>} />
        </div>
        {image && (
          <div className="relative md:basis-1/2">
            <Image
              className="inset-0 object-cover object-top w-full rounded-md shadow-lg md:absolute md:h-full bg-gray-400 dark:bg-slate-700"
              sizes="(max-width: 768px) 100vw, 432px"
              width={432}
              height={768}
              layout="cover"
              src={image.src}
              alt={image.alt || ''}
            />
          </div>
        )}
      </div>
    </WidgetWrapper>
  );
}
