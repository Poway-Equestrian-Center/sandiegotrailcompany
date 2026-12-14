// Runs the pass/fail checks against one site and prints a summary:
// check-routes, check-redirects, check-apex, check-head (view source) and check-datalayer.
// Screenshots and Lighthouse take longer and need a baseline; run them separately (scripts/README.md).
// Usage: node scripts/verify.mjs <baseUrl>     (or: npm run verify -- <baseUrl>)
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { baseUrlArg } from './lib/routes.mjs';

const base = baseUrlArg('node scripts/verify.mjs <baseUrl>');
const CHECKS = ['check-routes', 'check-redirects', 'check-apex', 'check-head', 'check-datalayer'];

const results = CHECKS.map((name) => {
  console.log(`\n=== ${name} ${base}\n`);
  const script = fileURLToPath(new URL(`./${name}.mjs`, import.meta.url));
  const { status } = spawnSync(process.execPath, [script, base], { stdio: 'inherit' });
  return { name, ok: status === 0 };
});

console.log('\n=== Summary\n');
for (const { name, ok } of results) console.log(`${ok ? 'pass' : 'FAIL'}  ${name}`);
process.exit(results.every((r) => r.ok) ? 0 : 1);
