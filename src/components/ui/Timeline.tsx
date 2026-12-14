import { twMerge } from 'tailwind-merge';

import Icon from '~/components/common/Icon';
import type { Item } from '~/types';

interface Props {
  items?: Item[];
  defaultIcon?: string;
  classes?: Record<string, string>;
}

/** Port of ui/Timeline.astro. */
export default function Timeline({ items = [], classes = {}, defaultIcon }: Props) {
  const {
    container: containerClass = '',
    panel: panelClass = '',
    title: titleClass = '',
    description: descriptionClass = '',
  } = classes;

  if (!items.length) return null;
  return (
    <div className={twMerge('space-y-0', containerClass)}>
      {items.map(({ title, description, icon, classes: itemClasses = {} }, index) => (
        <div
          key={index}
          className={twMerge(
            'flex intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade',
            panelClass,
            itemClasses?.panel
          )}
        >
          <div className="flex flex-col items-center mr-4 sm:mr-6 rtl:mr-0 rtl:ml-4 sm:rtl:ml-6">
            <div>
              <div className="flex items-center justify-center">
                {(icon || defaultIcon) && (
                  <div className="w-10 h-10 rounded-full bg-[#7C8B5A] text-white flex items-center justify-center shadow-sm ring-4 ring-[#7C8B5A]/20">
                    <Icon name={(icon || defaultIcon)!} className={twMerge('w-5 h-5', itemClasses?.icon)} />
                  </div>
                )}
              </div>
            </div>
            {index !== items.length - 1 && <div className="w-0.5 min-h-10 grow bg-[#7C8B5A]/30 my-2" />}
          </div>
          <div className={`pt-1 ${index !== items.length - 1 ? 'pb-8' : 'pb-2'}`}>
            {title && (
              <h3
                className={twMerge(
                  'text-lg sm:text-xl font-serif text-[#3b2314] dark:text-white font-normal leading-snug',
                  titleClass,
                  itemClasses?.title
                )}
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}
            {description && (
              <p
                className={twMerge(
                  'text-sm sm:text-base text-[#2c2c2c]/85 dark:text-slate-300 mt-2 leading-relaxed max-w-xl',
                  descriptionClass,
                  itemClasses?.description
                )}
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
