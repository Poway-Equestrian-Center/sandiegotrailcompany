# Styling Guide

## Where styles live

Everything is in `src/app/globals.css`, Tailwind v4 CSS-first. There is no `tailwind.config.js`.

- `@theme`: design tokens that become utilities.
- `:root`: brand variables (`--aw-color-*`, `--aw-font-*`).
- `@utility`: custom utilities (`btn`, `bg-page`…).
- Unlayered blocks at the end: site-specific CSS (carousel fade, matcha palette, share bar, `.post-body`). They
  win over Tailwind utilities, as they did on the Astro site.

The site is **light-only**: there is no dark mode and no `dark:` variant.

## Theme tokens

| Token               | Variable                  | Value        | Usage                            |
| ------------------- | ------------------------- | ------------ | -------------------------------- |
| `--color-primary`   | `--aw-color-primary`      | `#3b2314`    | `bg-primary`, `text-primary`     |
| `--color-secondary` | `--aw-color-secondary`    | `#c49a3c`    | `bg-secondary`, `text-secondary` |
| `--color-accent`    | `--aw-color-accent`       | `#8a9e7b`    | `bg-accent`, `text-accent`       |
| `--color-default`   | `--aw-color-text-default` | `#2c2c2c`    | `text-default`                   |
| `--color-muted`     | `--aw-color-text-muted`   | 66% charcoal | `text-muted`                     |

The page background is Warm Linen `#f5f0e8` (`bg-page`). Many hand-written pages use these hex values in
inline styles directly; that is expected.

## Custom utilities

| Utility         | Purpose                    |
| --------------- | -------------------------- |
| `bg-page`       | Warm Linen page background |
| `bg-dark`       | Saddle Brown section       |
| `text-page`     | Page text colour           |
| `btn`           | Base button                |
| `btn-primary`   | Primary call to action     |
| `btn-secondary` | Secondary button           |
| `btn-tertiary`  | Text-style button          |

## Fonts

Loaded with `next/font` in `src/app/fonts.ts`: DM Sans for body text and Cormorant Garamond for headings.
They are self-hosted and not preloaded (preloading cost mobile Lighthouse points; see the comment there).

- In CSS use `var(--font-dm-sans)` / `var(--font-cormorant)`, or the `font-sans` / `font-serif` /
  `font-heading` utilities.
- Don't write the family names: `next/font` renames them.
- To add a weight or a font, change `fonts.ts`. Every extra file is an extra download.

## Changing a colour

Edit the `--aw-color-*` variable under `:root` in `globals.css`. To add a token, add the variable there,
then `--color-yourname: var(--aw-color-yourname);` in `@theme`. Use it as `bg-yourname`, `text-yourname`.

## Scroll animations

```html
<div class="intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade"></div>
```

`~/components/common/IntersectObserver` (in the root layout) adds the `intersect` state.

## After a visual change

Take screenshots before and after with `scripts/screenshots.mjs`, compare them with
`scripts/compare-screenshots.py`, and check the page heights first (see `scripts/README.md`).
