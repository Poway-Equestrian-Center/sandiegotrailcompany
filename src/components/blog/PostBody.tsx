import { compileMDX } from 'next-mdx-remote/rsc';
import type { ComponentProps } from 'react';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import remarkSmartypants from 'remark-smartypants';

import PostCallout from '~/components/blog/PostCallout';
import PostCta from '~/components/blog/PostCta';
import Link from '~/components/common/Link';
import type { Post } from '~/lib/posts';

/**
 * Renders a post body. Astro's markdown pipeline applied GFM, smartypants and heading ids by default; the
 * same plugins run here so the HTML matches. MDX `import` lines name the old .astro components: they are
 * dropped and the components are supplied below instead, so the content files stay untouched.
 * Links go through common/Link, which tags FareHarbor links with data-track="book-now".
 */
const components = {
  PostCta,
  PostCallout,
  a: ({ href = '', ...rest }: ComponentProps<'a'>) => <Link href={href} {...rest} />,
};

const KNOWN_IMPORT = /^import\s+(PostCta|PostCallout)\s+from\s+'~\/components\/blog\/\1\.astro';\s*$/;

export default async function PostBody({ post }: { post: Post }) {
  const source =
    post.format === 'mdx'
      ? post.body
          .split('\n')
          .map((line) => {
            if (!line.startsWith('import ')) return line;
            if (!KNOWN_IMPORT.test(line)) throw new Error(`Unsupported import in ${post.id}.mdx: ${line}`);
            return '';
          })
          .join('\n')
      : post.body;

  const { content } = await compileMDX({
    source,
    components,
    options: {
      // Post content is our own, committed to the repo: JS expressions (e.g. href={RESERVE_URL}) are allowed.
      blockJS: false,
      mdxOptions: {
        format: post.format,
        // Keeps `export const` declarations (e.g. RESERVE_URL). next-mdx-remote strips all ESM otherwise.
        // Import lines were already removed above, so nothing is loaded dynamically.
        useDynamicImport: true,
        remarkPlugins: [remarkGfm, remarkSmartypants],
        rehypePlugins: [rehypeSlug],
      },
    },
  });
  return content;
}
