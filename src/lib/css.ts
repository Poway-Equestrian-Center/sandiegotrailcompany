import type { CSSProperties } from 'react';

/**
 * Turns an inline CSS declaration string ("font-size:13px;color:#c49a3c;") into a React style object.
 * The Astro markup builds many inline styles from strings and template literals; this keeps those
 * strings as they were. Used in server components, so it costs nothing on the client.
 */
export function css(declarations: string): CSSProperties {
  const style: Record<string, string> = {};
  // Split on semicolons that are not inside parentheses (url(...), rgba(...), clamp(...)).
  let depth = 0;
  let current = '';
  const parts: string[] = [];
  for (const ch of declarations) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) {
      parts.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  parts.push(current);
  for (const part of parts) {
    const i = part.indexOf(':');
    if (i === -1) continue;
    const prop = part.slice(0, i).trim();
    const value = part.slice(i + 1).trim();
    if (!prop || !value) continue;
    const key = prop.startsWith('--') ? prop : prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    style[key] = value;
  }
  return style as CSSProperties;
}
