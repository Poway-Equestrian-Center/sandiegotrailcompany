import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface LegacyRedirect {
  source: string;
  destination: string;
  statusCode: 301;
}

/**
 * Redirects that are not in public/_redirects because the Astro site served them some other way.
 * `/service-area/horse-boarding` was an Astro.redirect() page, which static output turned into a
 * 200 meta-refresh page. Here it becomes a real 301, in both forms like every other legacy URL.
 */
const EXTRA_REDIRECTS: LegacyRedirect[] = [
  { source: '/service-area/horse-boarding/', destination: '/ride-and-learn/horse-boarding/', statusCode: 301 },
  { source: '/service-area/horse-boarding', destination: '/ride-and-learn/horse-boarding/', statusCode: 301 },
];

/**
 * Parse the Cloudflare-format public/_redirects file (the legacy WordPress URL map) into Next.js
 * redirect rules. The file stays the single source of truth so no rule can be dropped in a manual copy.
 * Only literal `from to 301` lines are allowed; anything else fails the build rather than being skipped.
 */
export function loadLegacyRedirects(root = process.cwd()): LegacyRedirect[] {
  const file = join(root, 'public', '_redirects');
  const rules: LegacyRedirect[] = [];
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((raw, i) => {
      const line = raw.trim();
      if (!line || line.startsWith('#')) return;
      const parts = line.split(/\s+/);
      const [source, destination, status] = parts;
      const where = `public/_redirects:${i + 1}`;
      if (parts.length !== 3) throw new Error(`${where}: expected "from to 301", got "${line}"`);
      if (status !== '301') throw new Error(`${where}: only 301 is supported, got ${status}`);
      if (!source.startsWith('/') || !destination.startsWith('/')) throw new Error(`${where}: paths must start with /`);
      if (/[*:]/.test(source) || /[*:]/.test(destination)) throw new Error(`${where}: wildcards are not supported`);
      rules.push({ source, destination, statusCode: 301 });
    });
  return [...rules, ...EXTRA_REDIRECTS];
}
