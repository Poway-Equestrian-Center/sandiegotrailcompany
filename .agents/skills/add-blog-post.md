# Add a Blog Post

## Steps

1. Create `src/data/post/<slug>.md`, or `.mdx` to use the post components. The file name is the URL:
   `/blog/<slug>/`.
2. Add frontmatter:

```yaml
---
title: 'Your Post Title'
excerpt: 'One or two sentences shown on the Journal page and in search results.'
publishDate: 2026-12-15
image: '/images/ride-trail.jpg'
category: 'Ride & Learn'
tags:
  - trail rides
  - poway
author: 'San Diego Trail Company'
---
```

3. Write the post in Markdown: `##` headings, lists, links and images. GitHub-flavoured Markdown (tables,
   strikethrough) and smart quotes are on.
4. Run `npm run build`. The post appears on `/blog/` and in the sitemap automatically.

## Frontmatter fields

The schema is the zod schema in `src/lib/posts.ts`. An invalid post fails the build.

| Field         | Required | Description                                                                                           |
| ------------- | -------- | ----------------------------------------------------------------------------------------------------- |
| `title`       | yes      | Post title                                                                                            |
| `publishDate` | no       | `YYYY-MM-DD`; posts are sorted newest first                                                           |
| `updateDate`  | no       | `YYYY-MM-DD`                                                                                          |
| `draft`       | no       | `true` hides the post completely                                                                      |
| `excerpt`     | no       | Summary on the Journal page; also the share text                                                      |
| `image`       | no       | Featured image, a path under `public/` such as `/images/...`                                          |
| `video`       | no       | Featured video instead of an image: `src`, `label` (required), `poster`, `width`, `height`, `caption` |
| `category`    | no       | Single category string                                                                                |
| `tags`        | no       | List of strings                                                                                       |
| `author`      | no       | Author name                                                                                           |
| `metadata`    | no       | SEO overrides: `title`, `description`, `robots`, `openGraph.images`…                                  |

## MDX components

In a `.mdx` post, two components are available without importing them:

```mdx
<PostCta href="https://fareharbor.com/embeds/book/powaytrailcompany/items/">Book Your Ride</PostCta>

<PostCallout title="At a glance" icon="tabler:horseshoe" items={['Ages 7 and up', 'Groups of six or fewer']} />
```

Don't add `import` lines. The only ones allowed are the two old `~/components/blog/*.astro` imports in the
Rowdy Moms post, which are stripped at render time. Any other import fails the build.

## Notes

- Long titles: when `title` plus ` | San Diego Trail Company` exceeds 60 characters, the suffix is left off automatically.
- Share images come from `metadata.openGraph.images`, then the video poster, then `image`, then the site default.
