import clsx from 'clsx';

import Icon from '~/components/common/Icon';
import Button from '~/components/ui/Button';
import Headline from '~/components/ui/Headline';
import WidgetWrapper from '~/components/ui/WidgetWrapper';
import type { Headline as HeadlineProps, Item, Widget } from '~/types';

interface Props extends Omit<HeadlineProps, 'classes'>, Widget {
  items?: Item[];
  columns?: number;
}

/** Port of widgets/FAQs.astro. */
export default function FAQs({
  title = '',
  subtitle = '',
  tagline = '',
  items = [],
  columns = 2,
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
          : 'max-w-4xl';

  return (
    <WidgetWrapper id={id} isDark={isDark} containerClass={`max-w-7xl mx-auto ${classes?.container ?? ''}`} bg={bg}>
      <Headline title={title} subtitle={subtitle} tagline={tagline} />
      {items.length > 0 && (
        <div className={clsx('grid mx-auto gap-y-8 md:gap-y-12 gap-8', columnsClass)}>
          {items.map(({ title: itemTitle, description, icon, callToAction }, i) => (
            <div key={i} className="intersect-once motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade">
              <div className="flex flex-row max-w-none">
                <div className="flex justify-center">
                  <Icon
                    name={icon || 'tabler:chevron-right'}
                    className="flex-shrink-0 mt-1 w-6 h-6 text-primary mr-2 rtl:mr-0 rtl:ml-2"
                  />
                </div>
                <div className="mt-0.5">
                  {itemTitle && <h3 className="text-xl font-bold">{itemTitle}</h3>}
                  {description && (
                    <p
                      className={clsx({ 'mt-3': itemTitle }, 'text-muted')}
                      dangerouslySetInnerHTML={{ __html: description }}
                    />
                  )}
                  {callToAction && (
                    <div className={clsx({ 'mt-3': itemTitle || description })}>
                      <Button variant="link" {...callToAction} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </WidgetWrapper>
  );
}
