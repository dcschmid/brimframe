import type { APIContext } from 'astro';
import rss from '@astrojs/rss';
import { site } from '../config/site';
import { getPublishedPosts } from '../utils/devlog';

export const GET = async (context: APIContext) => {
  const posts = await getPublishedPosts();
  return rss({
    title: `${site.name} Devlog`,
    description: `Development notes from ${site.developerName} on making Riffcharged Racing.`,
    site: context.site ?? new URL(site.url),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.excerpt ?? post.data.description,
      pubDate: post.data.publishDate,
      link: `/devlog/${post.id}/`,
      categories: post.data.tags,
      author: `${post.data.author ?? site.developerName} (${site.contactEmail ?? site.url})`,
    })),
    customData: [
      `<language>${site.language}</language>`,
      site.socialImage
        ? [
            '<image>',
            `<url>${new URL(site.socialImage, site.url).href}</url>`,
            `<title>${site.name}</title>`,
            `<link>${site.url}</link>`,
            '<width>1200</width>',
            '<height>630</height>',
            '</image>',
          ].join('')
        : '',
    ]
      .filter(Boolean)
      .join(''),
  });
};
