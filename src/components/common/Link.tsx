import NextLink from 'next/link';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children?: ReactNode };

const isBooking = (href: string) => /^https?:\/\/([a-z0-9-]+\.)*fareharbor\.com\//i.test(href);
const isInternalPage = (href: string) => href.startsWith('/') && !href.startsWith('//');

/**
 * Every link on the site goes through this component.
 * - Internal page links use next/link (client-side navigation and prefetching). Page views on those
 *   navigations are reported by components/analytics/PageViewTracker.
 * - Anything else (external, mailto:, tel:, #anchors, files) is a plain <a>.
 * - FareHarbor booking links get data-track="book-now" for the GTM click trigger. The URL is never changed.
 */
export default function Link({ href, children, ...rest }: Props) {
  const trackProps = isBooking(href) ? { 'data-track': 'book-now' } : {};
  const isFile = /\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0]);
  if (isInternalPage(href) && !isFile && !rest.target) {
    return (
      <NextLink href={href} {...rest} {...trackProps}>
        {children}
      </NextLink>
    );
  }
  return (
    <a href={href} {...rest} {...trackProps}>
      {children}
    </a>
  );
}
