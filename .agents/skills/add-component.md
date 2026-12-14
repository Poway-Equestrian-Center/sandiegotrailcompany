# Add a Component

## Steps

1. Pick the folder:
   - `src/components/sdtc/` for site-specific pieces
   - `src/components/widgets/` for reusable page sections
   - `src/components/ui/` for small building blocks
2. Write it as a **server component** (no `'use client'`) unless it needs state, effects or event handlers.
3. If it does need them, split it: server markup in `X.tsx`, and the interactive part in a small `XClient.tsx`
   with `'use client'`. `Header.tsx` and `HeaderClient.tsx` are the example.
4. Put shared prop types in `src/types.ts`.

## Widget template

```tsx
import { twMerge } from 'tailwind-merge';

import Headline from '~/components/ui/Headline';
import WidgetWrapper from '~/components/ui/WidgetWrapper';
import type { Headline as HeadlineProps, Item, Widget } from '~/types';

interface Props extends Omit<HeadlineProps, 'classes'>, Widget {
  items?: Item[];
}

export default function MyWidget({
  title,
  subtitle,
  tagline,
  items = [],
  id,
  isDark = false,
  classes = {},
  bg,
}: Props) {
  return (
    <WidgetWrapper id={id} isDark={isDark} containerClass={twMerge('max-w-5xl', classes?.container as string)} bg={bg}>
      <Headline
        title={title}
        subtitle={subtitle}
        tagline={tagline}
        classes={classes?.headline as Record<string, string>}
      />
      <ul className="grid gap-6 md:grid-cols-2">
        {items.map((item, i) => (
          <li key={i}>{item.title}</li>
        ))}
      </ul>
    </WidgetWrapper>
  );
}
```

## Conventions

- Links go through `~/components/common/Link`, images through `next/image` or `~/components/common/Image`,
  icons through `~/components/common/Icon` (`tabler:<name>`).
- Accept a `classes` or `className` prop and merge it with `twMerge`.
- Scroll-in animations: `intersect-once intersect-quarter motion-safe:md:opacity-0 motion-safe:md:intersect:animate-fade`
  (handled by `~/components/common/IntersectObserver`).
- Inline styles copied from design specs can stay as strings with `css('a:b;c:d')` from `~/lib/css`.
- Every `'use client'` file adds JavaScript to the pages that use it. Keep those files small.
