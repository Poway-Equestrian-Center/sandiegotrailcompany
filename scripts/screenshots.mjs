// Full-page screenshots of every route (and the 404 page) at 1440 px desktop and 390 px mobile widths, with
// reduced motion, videos frozen at 0.5 s and Google tag hosts blocked. Run it once against the old site for a
// baseline and once against the new one, then compare with compare-screenshots.py.
// Usage: node scripts/screenshots.mjs <baseUrl> <outDir> [route,route,...]
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROUTES, NOT_FOUND_PROBE, TRACKING_HOST_PATTERN } from './lib/routes.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [baseUrl, outDir, only] = process.argv.slice(2);
// Optional third argument: comma-separated routes to capture (default: all routes + the 404 probe).
const selected = only ? only.split(',') : [...ROUTES, NOT_FOUND_PROBE];
if (!baseUrl || !outDir) {
  console.error('Usage: node scripts/screenshots.mjs <baseUrl> <outDir> [route,route,...]');
  process.exit(2);
}

const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
};

const slug = (route) => (route === '/' ? 'home' : route.replace(/^\/|\/$/g, '').replace(/\//g, '__'));

const browser = await chromium.launch();
for (const [name, opts] of Object.entries(VIEWPORTS)) {
  const dir = join(outDir, name);
  mkdirSync(dir, { recursive: true });
  const context = await browser.newContext({ ...opts, reducedMotion: 'reduce' });
  await context.route(TRACKING_HOST_PATTERN, (r) => r.abort());
  const page = await context.newPage();
  for (const route of selected) {
    const url = new URL(route, baseUrl).href;
    const res = await page.goto(url, { waitUntil: 'load', timeout: 60000 }).catch((e) => e);
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    // Scroll to the bottom and back so lazy images load, then freeze videos on a fixed frame.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
      await Promise.all(
        [...document.querySelectorAll('video')].map(
          (v) =>
            new Promise((resolve) => {
              v.pause();
              const done = () => resolve();
              v.addEventListener('seeked', done, { once: true });
              setTimeout(done, 3000);
              try {
                v.currentTime = 0.5;
              } catch {
                done();
              }
            })
        )
      );
      await document.fonts.ready;
    });
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    const file = join(dir, `${route === NOT_FOUND_PROBE ? '404' : slug(route)}.png`);
    await page.screenshot({ path: file, fullPage: true, animations: 'disabled' });
    const status = res && typeof res.status === 'function' ? res.status() : `ERR ${res?.message}`;
    console.log(`${name}\t${status}\t${route}`);
  }
  await context.close();
}
await browser.close();
