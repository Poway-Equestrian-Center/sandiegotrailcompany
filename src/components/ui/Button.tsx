import { twMerge } from 'tailwind-merge';

import Icon from '~/components/common/Icon';
import Link from '~/components/common/Link';
import type { CallToAction } from '~/types';

const variants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  tertiary: 'btn btn-tertiary',
  link: 'cursor-pointer hover:text-primary',
};

/**
 * Port of ui/Button.astro. `text` renders as plain text (Astro used set:html, but no call site passes markup).
 * Links go through common/Link (next/link inside, data-track on FareHarbor).
 */
export default function Button({
  variant = 'secondary',
  target,
  text = '',
  icon = '',
  class: className = '',
  type,
  href,
}: CallToAction) {
  const classes = twMerge(variants[variant] || '', className);
  const content = (
    <>
      {text}
      {icon && <Icon name={icon} className="w-5 h-5 ml-1 -mr-1.5 rtl:mr-1 rtl:-ml-1.5 inline-block" />}
    </>
  );

  if (type === 'button' || type === 'submit' || type === 'reset') {
    return (
      <button type={type} className={classes}>
        {content}
      </button>
    );
  }
  return (
    <Link href={href ?? '#'} className={classes} {...(target ? { target, rel: 'noopener noreferrer' } : {})}>
      {content}
    </Link>
  );
}
