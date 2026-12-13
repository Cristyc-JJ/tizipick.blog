# 构建与静态检查报告（Phase 06）

- **类型与模板检查 (`npm run check`)**：`astro check && tsc --noEmit` — 50 个源文件，0 errors，0 warnings，0 hints。
- **生产构建与索引 (`npm run build`)**：
  - `astro build`：1.35s 完成，输出 75 个静态页面与 `sitemap-index.xml`、`rss.xml`。
  - `pagefind --site dist`：0.205s 完成，索引 75 个页面（`zh-cn` 语言，7,693 词）。
- **全站静态审计 (`npm run audit`)**：`node scripts/audit-site.mjs` — 检查 75 页、7,159 条内链、213 张图片、297 个 JSON-LD 块，0 错误通过。
