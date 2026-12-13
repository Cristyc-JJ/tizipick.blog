# 移动端与多视口响应式验收报告（Phase 05）

> 测试工具：Playwright + Microsoft Edge Headless  
> 测试地址：`http://127.0.0.1:4321`（`astro preview` 真实构建产物服务）

## 1. 11 组视口全量验收矩阵
测试视口宽度：`320px`, `360px`, `375px`, `390px`, `414px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`。  
测试核心路由：`/`, `/airports/`, `/airports/bianyuan-jiedian/`, `/plans/`, `/compare/`, `/clients/clash-verge-rev/`, `/knowledge/`, `/search/`, `/faq/`（共 99 次视口×页面组合）。

| 检查项 | 结果 |
| --- | --- |
| HTTP 200 状态 | 99 / 99 通过 |
| 横向滚动条溢出 (`scrollWidth > innerWidth`) | 0 次（全视口零横向溢出） |
| 控制台报错 (`console.error` / `pageerror`) | 0 个 |
| 图片加载完整性（含滚动触发懒加载） | 100% 加载成功（`naturalWidth > 0`） |

## 2. 真实交互功能测试
- **移动端折叠菜单（375px）**：点击 `#mobile-menu-toggle` 后 `#mobile-nav-drawer` 正常展开。
- **品牌横向对比（`/compare/`）**：切换 `#brand-b` 为 `速界` 后表格实时同步更新。
- **站内搜索（`/search/?q=边缘节点`）**：Pagefind UI 正常初始化并渲染检索结果。
