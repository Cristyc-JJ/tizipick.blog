# V2.0 响应式与多视口浏览器验收报告

> 测试工具：Playwright + Microsoft Edge Headless (`v2_qa.mjs`)  
> 测试地址：`http://127.0.0.1:4321`（`astro preview` 真实构建产物）

## 1. 验收范围与结果
- **10 组视口宽度**：`320px`, `360px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`
- **18 个核心路由**：`/`, `/tizi/`, `/tizi/2026/`, `/tizi/stable/`, `/tizi/cheap/`, `/buying-route/`, `/airports/`, `/airports/bianyuan-jiedian/`, `/plans/`, `/lines/`, `/devices/`, `/subscriptions/`, `/diagnostics/`, `/updates/`, `/compare/`, `/search/`, `/articles/pillar-01-buying-decision-guide/`, `/articles/new-01-2026-2027-tizi-complete-guide/`
- **12 家品牌独立详情页**：逐一验证 `/airports/<slug>/` HTTP 200 及 `.brand-logo-box-lg img` WebP Logo 加载完整。
- **4 项真实交互**：375px 移动菜单展开、首页有效流量计算器、`/compare/` 品牌对比切换、`/search/` Pagefind 检索。

| 检查项 | 实测结果 | 状态 |
| --- | --- | --- |
| 控制台报错 (`console.error` / `pageerror`) | 0 个 | PASS |
| 横向滚动条溢出 (`scrollWidth > innerWidth`) | 0 次 | PASS |
| 图片加载失败或宽高异常 | 0 张 | PASS |
| 12 家品牌详情页 Logo 加载 | 12 / 12 加载完整 | PASS |
| 综合状态 | `ALL V2.0 BROWSER QA CHECKS PASSED!` | PASS |
