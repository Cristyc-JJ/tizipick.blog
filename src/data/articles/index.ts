import { PILLARS_1 } from './pillars-1';
import { PILLARS_2 } from './pillars-2';
import { LONGTAIL_1_COST } from './longtail-1-cost';
import { LONGTAIL_2_CYCLE } from './longtail-2-cycle';
import { LONGTAIL_3_TRUTH } from './longtail-3-truth';
import { LONGTAIL_4_LINES } from './longtail-4-lines';
import { LONGTAIL_5_SUB } from './longtail-5-sub';
import { LONGTAIL_6_DECISION } from './longtail-6-decision';
import { NEW_ARTICLES_01_04 } from './new-01-04';
import { NEW_ARTICLES_05_08 } from './new-05-08';
import { NEW_ARTICLES_09_12 } from './new-09-12';
import { NEW_ARTICLES_13_16 } from './new-13-16';
import { NEW_ARTICLES_17_20 } from './new-17-20';
import { NEW_ARTICLES_21_24 } from './new-21-24';
import type { ArticleCategory, ArticleItem } from './types';

export type { ArticleCategory, ArticleItem } from './types';

export const ARTICLES: ArticleItem[] = [
  ...NEW_ARTICLES_01_04,
  ...NEW_ARTICLES_05_08,
  ...NEW_ARTICLES_09_12,
  ...NEW_ARTICLES_13_16,
  ...NEW_ARTICLES_17_20,
  ...NEW_ARTICLES_21_24,
  ...PILLARS_1,
  ...PILLARS_2,
  ...LONGTAIL_1_COST,
  ...LONGTAIL_2_CYCLE,
  ...LONGTAIL_3_TRUTH,
  ...LONGTAIL_4_LINES,
  ...LONGTAIL_5_SUB,
  ...LONGTAIL_6_DECISION,
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: ArticleCategory): ArticleItem[] {
  return ARTICLES.filter((a) => a.category === category);
}
