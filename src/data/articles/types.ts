export type ArticleCategory =
  | 'pillar'
  | 'cost'
  | 'cycle'
  | 'truth'
  | 'lines'
  | 'subscription'
  | 'decision'
  | 'tizi'
  | 'client'
  | 'ai'
  | 'trade'
  | 'review';

export interface ArticleTable {
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: ArticleTable;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleItem {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  keyword: string;
  category: ArticleCategory;
  categoryLabel: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  summary: string;
  sections: ArticleSection[];
  relatedLinks: { label: string; href: string }[];
  faqs: ArticleFaq[];
}
