import clsx from 'clsx';

import Icon from '~/components/common/Icon';
import Image from '~/components/common/Image';
import Button from '~/components/ui/Button';
import Headline from '~/components/ui/Headline';
import WidgetWrapper from '~/components/ui/WidgetWrapper';
import type { CallToAction, Headline as HeadlineProps, ImageProps, Item, Widget } from '~/types';

interface Props extends Omit<HeadlineProps, 'classes'>, Widget {
  content?: string;
  callToAction?: CallToAction;
  items?: Item[];
  columns?: number;
  image?: ImageProps;
  isReversed?: boolean;
  isAfterContent?: boolean;
}

/** Port of widgets/Content.astro. */
export default function Content({
  title,
  subtitle,
  tagline,
  content,
  callToAction,
  items = [],
  columns,
  image,
  isReversed = false,
  isAfterContent = false,
  id,
  isDark = false,
  classes = {},
  bg,
}: Props) {
  const columnsClass =
    columns === 4
      ? 'lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2'
      : columns === 3
        ? 'lg:grid-cols-3 sm:grid-cols-2'
        : columns === 2
          ? 'sm:grid-cols-2'
          : '';

  return (
    <WidgetWrapper
      id={id}
      isDark={isDark}
      containerClass={`max-w-7xl mx-auto ${isAfterContent ? 'pt-0 md:pt-0 lg:pt-0' : ''} ${classes?.container ?? ''}`}
      bg={bg}
    >
      <Headline
        title={title}
        subtitle={subtitle}
        tagline={tagline}
        classes={{
          container: 'max-w-xl sm:mx-auto lg:max-w-2xl',
          title: 'text-4xl md:text-5xl font-bold tracking-tighter mb-4 font-heading',
          subtitle: 'max-w-3xl mx-auto sm:text-center text-xl text-muted dark:text-slate-400',
        }}
      />
      <div className="mx-auto max-w-7xl p-4 md:px-8">
        <div className={`md:flex ${isReversed ? 'md:flex-row-reverse' : ''} md:gap-16`}>
          <div className="md:basis-1/2 self-center">
            {content && (
              <div className="mb-12 text-lg dark:text-slate-400" dangerouslySetInnerHTML={{ __html: content }} />
            )}

            {callToAction && (
              <div className="mt-[-40px] mb-8 text-primary">
                <Button variant="link" {...callToAction} />
              </div>
            )}

            {items.length > 0 && (
              <div className={clsx('grid mx-auto gap-y-4 md:gap-y-8 gap-8', columnsClass)}>
                {items.map(({ title: itemTitle, description, icon, callToAction: itemCta }, i) => (
                  <div
                    key={i}
                    className="intersect-once motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade"
                  >
                    <div className="flex flex-row max-w-none">
                      <div className="flex justify-center">
                        <Icon
                          name={icon || 'tabler:check'}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-green-600 dark:bg-green-700 text-gray-50 p-1 mr-2 rtl:mr-0 rtl:ml-2"
                        />
                      </div>
                      <div className="mt-0.5">
                        {itemTitle && (
                          <h3 className="text-lg font-medium leading-6 dark:text-white ml-2 rtl:ml-0 rtl:mr-2">
                            {itemTitle}
                          </h3>
                        )}
                        {description && (
                          <p
                            className={clsx(
                              { 'mt-3': itemTitle },
                              'text-muted dark:text-slate-400 ml-2 rtl:ml-0 rtl:mr-2'
                            )}
                            dangerouslySetInnerHTML={{ __html: description }}
                          />
                        )}
                        {itemCta && (
                          <div
                            className={clsx(
                              { 'mt-3': itemTitle || description },
                              'text-lg font-medium leading-6 dark:text-white ml-2 rtl:ml-0 rtl:mr-2'
                            )}
                          >
                            <Button variant="link" {...itemCta} />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div aria-hidden="true" className="mt-10 md:mt-0 md:basis-1/2">
            {image && (
              <div className="relative m-auto max-w-4xl">
                <Image
                  className="mx-auto w-full rounded-lg bg-gray-500 shadow-lg"
                  width={500}
                  height={500}
                  sizes="(max-width: 768px) 100vw, 432px"
                  layout="responsive"
                  src={image.src}
                  alt={image.alt ?? ''}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </WidgetWrapper>
  );
}
