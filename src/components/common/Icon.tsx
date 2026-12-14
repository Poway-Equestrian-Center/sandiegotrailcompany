import type { CSSProperties } from 'react';
import { getIconData, iconToHTML, iconToSVG, replaceIDs } from '@iconify/utils';
import tabler from '@iconify-json/tabler/icons.json';

export interface IconProps {
  /** Iconify name, e.g. "tabler:arrow-right". Only the tabler set is used on this site. */
  name: string;
  className?: string;
  style?: CSSProperties;
  'aria-hidden'?: boolean | 'true' | 'false';
}

/**
 * Inline SVG icon rendered on the server, replacing astro-icon's <Icon>. Same markup: width/height 1em,
 * the icon's viewBox, and data-icon. Server component only: the icon JSON never reaches the browser.
 */
export default function Icon({ name, className, style, ...rest }: IconProps) {
  const [prefix, iconName] = name.split(':');
  if (prefix !== 'tabler') throw new Error(`Icon set "${prefix}" is not installed (${name})`);
  const data = getIconData(tabler, iconName);
  if (!data) throw new Error(`Unknown icon: ${name}`);
  const { attributes, body } = iconToSVG(data, { height: '1em', width: '1em' });
  const html = iconToHTML(replaceIDs(body), attributes);
  // Extract the attributes iconify computed and render a real React <svg> so className/style apply.
  const inner = html.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={attributes.width}
      height={attributes.height}
      viewBox={attributes.viewBox}
      className={className}
      style={style}
      data-icon={name}
      {...rest}
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}
