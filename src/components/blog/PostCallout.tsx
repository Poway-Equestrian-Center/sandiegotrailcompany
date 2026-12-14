import { Fragment, type ReactNode } from 'react';

import Icon from '~/components/common/Icon';

interface Props {
  title: string;
  icon?: string;
  items: { label: string; value: string }[];
  children?: ReactNode;
}

/** Boxed fact list for MDX posts (event details, pricing). Port of PostCallout.astro. */
export default function PostCallout({ title, icon, items, children }: Props) {
  return (
    <aside
      className="post-callout rounded-lg my-8 p-6 sm:p-8"
      style={{
        backgroundColor: '#fff',
        border: '1px solid rgba(59,35,20,0.12)',
        borderLeft: '4px solid #8a9e7b',
      }}
    >
      <p
        className="flex items-center gap-2 uppercase"
        style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.18em', color: '#3b2314', marginBottom: '1em' }}
      >
        {icon && <Icon name={icon} className="w-5 h-5" style={{ color: '#8a9e7b' }} aria-hidden="true" />}
        {title}
      </p>
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[max-content_1fr]">
        {items.map(({ label, value }, i) => (
          <Fragment key={i}>
            <dt style={{ fontSize: '13px', fontWeight: 600, color: '#3b2314', letterSpacing: '0.05em' }}>{label}</dt>
            <dd style={{ fontSize: '16px', color: '#2c2c2c', lineHeight: 1.6, margin: '0 0 0.4em 0' }}>{value}</dd>
          </Fragment>
        ))}
      </dl>
      {children}
    </aside>
  );
}
