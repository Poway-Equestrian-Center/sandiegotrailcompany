import type { Metadata } from 'next';

import BlogIndex, { blogIndexMeta } from '~/components/blog/BlogIndex';
import { buildMetadata } from '~/lib/metadata';

export const metadata: Metadata = buildMetadata(blogIndexMeta(1));

export default function BlogPage() {
  return <BlogIndex page={1} />;
}
