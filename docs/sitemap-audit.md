# Sitemap 与爬虫索引审计报告（Phase 07）

1. **XML Sitemap**：`dist/sitemap-index.xml` 与 `dist/sitemap-0.xml` 已由 `@astrojs/sitemap` 自动生成，已过滤 `/404` 页面。
2. **HTML Sitemap**：`/sitemap/`（`dist/sitemap/index.html`）完整索引核心栏目、12 家品牌档案、客户端专题与全部 56 篇原创文章。
3. **Robots.txt**：`dist/robots.txt` 允许主流爬虫抓取，屏蔽 `/404` 与 `/404.html`，并声明 `Sitemap: https://tizipick.blog/sitemap-index.xml`。
4. **RSS 订阅**：`dist/rss.xml` 已生成并包含全部 56 篇原创文章。
