# 结构化数据（JSON-LD）审计报告（Phase 07）

- **全站 JSON-LD 块总数**：**465 个**（全部通过 `JSON.parse()` 合法性校验）。
- **Schema 类型分布**：
  - `Organization` & `WebSite`（含 `SearchAction`）：全站基础注入。
  - `BreadcrumbList`：全站子页面面包屑导航自动注入。
  - `ItemList`：首页 12 家品牌数据库与 `/airports/` 目录页注入。
  - `Article`：56 篇原创支柱与长尾文章页注入。
  - `FAQPage`：首页、`/faq/`、12 家品牌详情页及含 FAQ 的文章页注入。
  - `HowTo`：6 大客户端教程页（`/clients/<slug>/`）注入。
- **合规性**：全站未虚构任何 `AggregateRating`、`Review` 评分或虚假测速数据。
