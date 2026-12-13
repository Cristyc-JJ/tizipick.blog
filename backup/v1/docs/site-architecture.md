# 梯子优选（tizipick.blog）全站架构与 URL 规范

## 1. 技术栈选型
- **核心框架**：Astro 5.x + TypeScript（纯静态输出 `output: 'static'`）
- **全文检索**：Pagefind（构建后生成静态索引，支持中文分词与即时检索）
- **站点地图与订阅**：`@astrojs/sitemap`（XML Sitemap）+ `/sitemap/`（HTML Sitemap）+ `@astrojs/rss`（`/rss.xml`）
- **样式方案**：原生语义化 CSS 设计系统（Design Tokens + 响应式 Grid/Flex，零第三方重型框架阻塞，确保 Mobile-First 与极致 LCP）

---

## 2. 全站 URL 目录结构

| 模块 | URL 路径 | 页面定位 |
| --- | --- | --- |
| **首页** | `/` | 品牌主视觉 + 边缘节点重点展示 + 12 家品牌库 + 按需查找 + 套餐比较 + 客户端 + 知识库 + 精选文章 + FAQ |
| **梯子推荐专题** | `/tizi/` | 梯子推荐总览入口 |
| | `/tizi/2026/` | 2026 梯子推荐专题 |
| | `/tizi/2027/` | 2027 梯子推荐前瞻与选购标准 |
| | `/tizi/stable/` | 稳定梯子推荐（线路与晚高峰维度） |
| | `/tizi/cheap/` | 便宜梯子选购指南 |
| | `/tizi/value/` | 高性价比梯子推荐 |
| | `/tizi/guide/` | 梯子选购指南与新手避坑 |
| **机场品牌库** | `/airports/` | 12 家机场品牌数据库总览 |
| | `/airports/recommend/` | 机场推荐专题 |
| | `/airports/<slug>/` | 12 家品牌独立档案与评测详情页（含边缘节点专属深度专题结构） |
| **套餐与对比** | `/plans/` | 套餐价格中心（严格按月付→季付→半年付→年付→一次性） |
| | `/compare/` | 品牌横向对比工具 |
| **品牌评测索引** | `/reviews/` | 品牌独立评测汇总（内链至 12 家详情页） |
| **客户端教程** | `/clients/` | 客户端总览（Clash Verge Rev / Mihomo / Shadowrocket / v2rayN / FlClash / sing-box） |
| | `/clients/<slug>/` | 6 大客户端独立专题页 |
| **网络知识库** | `/knowledge/` | 网络知识库总览（协议、线路、订阅、场景） |
| | `/knowledge/protocol/` | 代理协议百科（SSR/SS/V2Ray/VMess/VLESS/REALITY/Trojan/Hysteria2） |
| | `/knowledge/network/` | 线路架构百科（IEPL/IPLC/CN2 GIA/BGP/延迟与丢包） |
| | `/knowledge/subscribe/` | 订阅机制、流量倍率、DNS、TUN 模式与分流规则 |
| | `/knowledge/scenarios/` | 使用场景（日常/跨境办公/AI 工具 ChatGPT & Gemini/流媒体/多平台） |
| **文章系统** | `/articles/` | 原创文章归档列表 |
| | `/articles/<slug>/` | 25+ 篇深度原创文章 |
| **故障排查** | `/troubleshooting/` | 8 大常见故障排查中心（超时、订阅失败、Clash 启动、DNS、断流等） |
| **FAQ 与搜索** | `/faq/` | 高频问题中心（含 FAQPage JSON-LD） |
| | `/search/` | Pagefind 全站检索页 |
| **站点治理（页脚七项）** | `/about/` `/privacy/` `/terms/` `/disclaimer/` `/corrections/` `/changelog/` `/sitemap/` | 品牌透明与合规信息 |
