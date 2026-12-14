import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

// Next.js recommended rules (React, hooks, a11y, Core Web Vitals, TypeScript) plus the rules the
// Astro site enforced.
const config = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    files: ['**/*.{js,jsx,mjs}'],
    rules: {
      'no-mixed-spaces-and-tabs': ['error', 'smart-tabs'],
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', destructuredArrayIgnorePattern: '^_' }],
      '@typescript-eslint/no-non-null-assertion': 'off',
      // Page copy is prose full of apostrophes and quotes, carried over verbatim from the Astro pages.
      // Escaping them would not change the rendered HTML.
      'react/no-unescaped-entities': 'off',
    },
  },
  {
    ignores: ['.next/**', 'out/**', 'node_modules/**', '.github/**', 'legacy/**', 'next-env.d.ts'],
  },
];

export default config;
