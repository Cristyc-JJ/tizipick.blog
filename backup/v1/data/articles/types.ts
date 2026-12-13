export type ArticleCategory = 'guides' | 'brand' | 'network' | 'protocol' | 'clients' | 'troubleshooting';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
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
