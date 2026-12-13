# 全站 SEO 技术审计报告（Phase 06）

> 审计工具：`scripts/audit-site.mjs`（构建后全量静态产物扫描）  
> 审计范围：`dist/` 下全部 **75 个静态 HTML 页面**

| 审计项目 | 审计结果 | 说明 |
| --- | --- | --- |
| **静态页面总数** | 75 页（含 `/404.html`） | 100% 静态 HTML 输出，搜索引擎可直接抓取 |
| **Title 唯一性** | 75 / 75 通过 | 0 缺失，0 重复 |
| **Meta Description 唯一性** | 75 / 75 通过 | 0 缺失，0 重复 |
| **H1 唯一性** | 75 / 75 通过 | 每页严格唯一 `<h1>` |
| **Canonical 标签** | 75 / 75 通过 | 指向 `https://tizipick.blog/...` |
| **图片 Alt 与可达性** | 213 / 213 通过 | 0 缺失 Alt，0 坏图 |
| **JSON-LD 结构化数据** | 297 个脚本块全部合法 | 覆盖 `Organization`、`WebSite`、`BreadcrumbList`、`ItemList`、`Article`、`FAQPage`、`HowTo` |
| **XML Sitemap** | `dist/sitemap-index.xml` 已生成 | `@astrojs/sitemap` 自动生成 |
| **HTML Sitemap** | `/sitemap/` 已生成 | 全站导航与 26 篇文章索引 |
| **RSS 订阅** | `dist/rss.xml` 已生成 | 收录全部 26 篇原创文章 |
| **Robots.txt** | `dist/robots.txt` 已生成 | 允许抓取并声明 Sitemap |
| **Pagefind 全文搜索** | 75 页 / 7,693 词已索引 | 中文分词检索正常 |
