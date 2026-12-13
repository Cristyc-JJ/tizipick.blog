import type { APIContext } from 'astro';
import { BRANDS } from '../data/brands/index';
import { ARTICLES } from '../data/articles/index';
import { CLIENTS } from '../data/clients';

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
}

const STATIC_ENTRIES: SitemapEntry[] = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/tizi/', changefreq: 'weekly', priority: '0.9' },
  { path: '/tizi/2026/', changefreq: 'weekly', priority: '0.9' },
  { path: '/tizi/2027/', changefreq: 'weekly', priority: '0.9' },
  { path: '/tizi/stable/', changefreq: 'weekly', priority: '0.8' },
  { path: '/tizi/cheap/', changefreq: 'weekly', priority: '0.8' },
  { path: '/tizi/value/', changefreq: 'weekly', priority: '0.8' },
  { path: '/tizi/guide/', changefreq: 'weekly', priority: '0.8' },
  { path: '/buying-route/', changefreq: 'weekly', priority: '0.9' },
  { path: '/airports/', changefreq: 'weekly', priority: '0.9' },
  { path: '/airports/recommend/', changefreq: 'weekly', priority: '0.8' },
  { path: '/plans/', changefreq: 'weekly', priority: '0.9' },
  { path: '/compare/', changefreq: 'weekly', priority: '0.8' },
  { path: '/lines/', changefreq: 'weekly', priority: '0.8' },
  { path: '/devices/', changefreq: 'weekly', priority: '0.8' },
  { path: '/subscriptions/', changefreq: 'weekly', priority: '0.8' },
  { path: '/diagnostics/', changefreq: 'weekly', priority: '0.8' },
  { path: '/updates/', changefreq: 'daily', priority: '0.8' },
  { path: '/articles/', changefreq: 'daily', priority: '0.9' },
  { path: '/clients/', changefreq: 'weekly', priority: '0.8' },
  { path: '/knowledge/', changefreq: 'weekly', priority: '0.8' },
  { path: '/knowledge/network/', changefreq: 'weekly', priority: '0.7' },
  { path: '/knowledge/protocol/', changefreq: 'weekly', priority: '0.7' },
  { path: '/knowledge/scenarios/', changefreq: 'weekly', priority: '0.7' },
  { path: '/knowledge/subscribe/', changefreq: 'weekly', priority: '0.7' },
  { path: '/reviews/', changefreq: 'weekly', priority: '0.8' },
  { path: '/troubleshooting/', changefreq: 'weekly', priority: '0.7' },
  { path: '/faq/', changefreq: 'weekly', priority: '0.7' },
  { path: '/about/', changefreq: 'monthly', priority: '0.5' },
  { path: '/changelog/', changefreq: 'weekly', priority: '0.6' },
  { path: '/corrections/', changefreq: 'monthly', priority: '0.5' },
  { path: '/disclaimer/', changefreq: 'monthly', priority: '0.4' },
  { path: '/privacy/', changefreq: 'monthly', priority: '0.4' },
  { path: '/terms/', changefreq: 'monthly', priority: '0.4' },
  { path: '/sitemap/', changefreq: 'weekly', priority: '0.5' },
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET(context: APIContext) {
  const siteUrl = (context.site?.toString() ?? 'https://tizipick.blog').replace(/\/$/, '');

  const entries: SitemapEntry[] = [
    ...STATIC_ENTRIES,
    ...BRANDS.map((brand) => ({
      path: `/airports/${brand.slug}/`,
      lastmod: brand.lastVerifiedAt,
      changefreq: 'weekly',
      priority: brand.isFeatured ? '0.95' : '0.85',
    })),
    ...CLIENTS.map((client) => ({
      path: `/clients/${client.slug}/`,
      changefreq: 'monthly',
      priority: '0.75',
    })),
    ...ARTICLES.map((article) => ({
      path: `/articles/${article.slug}/`,
      lastmod: article.updatedAt,
      changefreq: 'monthly',
      priority: article.slug.startsWith('pillar-') ? '0.85' : '0.75',
    })),
  ];

  const urlsXml = entries
    .map((entry) => {
      const loc = `${siteUrl}${entry.path}`;
      return [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        entry.lastmod ? `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : null,
        entry.changefreq ? `    <changefreq>${entry.changefreq}</changefreq>` : null,
        entry.priority ? `    <priority>${entry.priority}</priority>` : null,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
