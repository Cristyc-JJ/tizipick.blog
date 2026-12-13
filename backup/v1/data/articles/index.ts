import { ARTICLES_PART_1 } from './part1';
import { ARTICLES_PART_2 } from './part2';
import { ARTICLES_PART_3 } from './part3';
import type { ArticleCategory, ArticleItem } from './types';

export type { ArticleCategory, ArticleItem } from './types';

export const ARTICLES: ArticleItem[] = [
  ...ARTICLES_PART_1,
  ...ARTICLES_PART_2,
  ...ARTICLES_PART_3,
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: ArticleCategory): ArticleItem[] {
  return ARTICLES.filter((a) => a.category === category);
}
