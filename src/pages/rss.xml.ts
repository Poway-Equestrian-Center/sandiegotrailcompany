import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from 'astrowind:config';

export async function GET(context: APIContext) {
  const posts = (await getCollection('post', ({ data }) => !data.draft)).sort(
    (a, b) => (b.data.publishDate?.valueOf() ?? 0) - (a.data.publishDate?.valueOf() ?? 0)
  );

  return rss({
    title: `${SITE.name} Journal`,
    description:
      'Stories, guides, and news from San Diego Trail Company — trail rides, ranch life, and our horse rescue mission in Poway, CA.',
    site: context.site ?? SITE.site ?? '',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.excerpt,
      link: `/blog/${post.id}/`,
      pubDate: post.data.publishDate,
      categories: post.data.category ? [post.data.category] : undefined,
    })),
    customData: '<language>en-us</language>',
  });
}
