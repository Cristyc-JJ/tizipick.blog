import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { ARTICLES } from '../data/articles/index';

export function GET(context: APIContext) {
  return rss({
    title: '梯子优选 | 2026–2027 梯子推荐与网络技术博客',
    description: '梯子优选原创选购指南、机场品牌档案、客户端使用教程与网络技术解析更新订阅。',
    site: context.site ?? 'https://tizipick.blog',
    items: ARTICLES.map((article) => ({
      title: article.title,
      pubDate: new Date(article.updatedAt),
      description: article.description,
      link: `/articles/${article.slug}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
