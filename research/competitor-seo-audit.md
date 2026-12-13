# 竞品全站 SEO 深度审计报告（Phase 00）

> 审计时间：2026-12-12  
> 审计对象：第一组核心 SEO 竞品（`jichangpai.com`、`jichangyouxuan.blog/airports/`、`airpick.co/airport/`）、第二组品牌资料及设计参考（`fanqiangjichang.cc`、`jichangssr.vip`）  
> 数据来源：真实 HTTP 抓取（HTML `<head>`、H1–H3、`robots.txt`、`sitemap.xml` / `sitemap-index.xml`、JSON-LD、内链结构）

---

## 1. 五站核心 SEO 基础指标总览

| 维度 | jichangpai.com | jichangyouxuan.blog/airports/ | airpick.co/airport/ | fanqiangjichang.cc | jichangssr.vip |
| --- | --- | --- | --- | --- | --- |
| **HTTP 状态** | 200 | 200 | 200 | 200 | 200 |
| **Title** | `机场优选｜机场推荐、稳定节点与线路评测` | `机场导航：34家机场品牌资料库、官网入口与套餐价格｜机场优选` | `机场推荐与排行榜 · 2026 稳定便宜梯子选购指南 \| AirPick · 机场推荐` | `2026年12月机场推荐与排行榜：12家机场品牌评测、套餐价格对比与选购指南 \| 墙外机场` | `机场推荐与机场排行榜 - 稳定机场、靠谱机场及深度评测 \| 机场SSR` |
| **Meta Description** | 强调不依赖虚假排名的选择方法、稳定性判断、线路解释与套餐比较工具 | 强调收录 34 家官网入口、套餐价格、每 GB 成本、优惠码、设备与客户端，不虚构评分 | 强调 2026 全景指南：稳定排行、便宜平价、按量计费与 IEPL 专线测评 | 强调持续整理品牌资料、套餐价格、节点线路、使用体验与选购信息 | 强调机场推荐、排行、品牌评测与套餐价格对比及使用教程 |
| **H1** | `机场优选｜机场推荐、稳定节点与线路评测` | `34 家机场导航：品牌图鉴与官网注册入口` | `机场推荐与排行榜 · 2026 深度选购指南` | `2026年12月机场推荐与排行榜：12家机场品牌评测、套餐价格对比与选购指南` | `机场推荐与机场排行榜：稳定、靠谱、高性价比机场深度评测` |
| **Canonical** | `https://jichangpai.com/` | `https://jichangyouxuan.blog/airports/` | `https://airpick.co/airport/` | `https://fanqiangjichang.cc/` | `https://jichangssr.vip/` |
| **Robots.txt** | `Allow: /` + `sitemap-index.xml` | `Allow: /` + `bingbot` + `sitemap.xml` | 注释清晰，`sitemap.xml` | `Allow: /` + `Disallow: /brands/template-preview/`, `/404` | `Allow: /` + `Disallow: /404` + `sitemap.xml` & `sitemap-index.xml` |
| **Sitemap URL 数** | 133 | 78 | 576 | 48 | 104 |
| **RSS** | `/rss.xml` | 无 | 无 | `/rss.xml` | `/rss.xml` |
| **图片 Alt 缺失** | 0 / 2 | 0 / 3 | 1 / 1 | 0 / 48 | 0 / 22 |
| **JSON-LD** | `WebSite`, `Organization`, `WebPage` | `Organization`, `WebSite`, `BreadcrumbList`, `CollectionPage` (`ItemList`) | `CollectionPage`, `BreadcrumbList` | `Organization`, `WebSite`, `Article` | `Organization`, `WebSite`, `FAQPage` |

---

## 2. 分站深度分析与可吸收方向

### 2.1 jichangpai.com（核心 SEO 竞品）
- **定位与优势**：去榜单化、强方法论与决策工具驱动。首页直接提出“真实数据为空时，结论也应该为空”，弱化主观排名，强化判断路径（入门选择、稳定性判断、线路与节点、套餐与流量、场景选择、风险与售后、评测方法、故障与订阅）。
- **URL 与内容策略**：133 个页面大量为短路径方法论指南（如 `/choice-ask-better-questions/`、`/compare-normalize-terms/`、`/tools/`、`/methodology/`），并配置 `/editorial-policy/`、`/source-policy/` 等 E-E-A-T 信任页面。
- **可吸收点**：透明的评测/资料核验原则（不虚构未知数据）、有效流量与倍率计算工具、来源与编辑政策透明度。

### 2.2 jichangyouxuan.blog（核心 SEO 竞品）
- **定位与优势**：结构化品牌数据库 + 商业转化工具型门户。拥有 34 家品牌独立档案页（`/airports/<slug>/`），并配套 `/prices/`（套餐价格对比）、`/budget-guide/`（按预算选）、`/traffic-packages/`（一次性流量包）、`/device-guide/`（设备与客户端）、`/buying-guide/`。
- **技术 SEO 亮点**：使用 `CollectionPage` + `ItemList` 标记品牌目录，`BreadcrumbList` 标记面包屑，明确声明 `bingbot` 允许抓取。
- **可吸收点**：品牌数据库字段标准化、按预算/付款周期/流量包/设备多维度筛选入口、每 GB 成本透明计算逻辑。

### 2.3 airpick.co（核心 SEO 竞品）
- **定位与优势**：大规模 Topic Cluster（576 个 URL）。采用严格的三级目录树：`/airport/ranking/`（综合/稳定/性价比）、`/airport/price/`（便宜/月付与年付/按量计费）、`/airport/type/`（专线/免费试用/优惠码），此外还有 `/vpn/`、`/clash/`、`/nodes/`、`/tizi/`、`/tutorial/`、`/brands/`、`/help/`。
- **风险警示**：URL 数量庞大但部分页面存在 alt 缺失、Meta Keywords 堆砌风险。梯子优选应学习其**清晰的搜索意图分层**，但避免生产同质化低质量长尾页。

### 2.4 fanqiangjichang.cc（品牌资料与设计参考）
- **定位与优势**：12 家核心品牌统一展示（边缘节点、极连云、光年梯、速界、快狸、可信云、云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速），首页涵盖“先按使用方式选”“12 家快速对比表”“连续深度评测”“付款前 6 项核对清单”“知识库”“精选 FAQ”。
- **可吸收点**：12 家品牌的统一字段呈现方式、品牌档案与知识库/FAQ 的联动结构。

### 2.5 jichangssr.vip（品牌资料与设计参考）
- **定位与优势**：结构最接近“品牌数据库 + 知识百科门户”。具备 12 家独立品牌页（`/airports/<slug>/`）、`/plans/`、`/compare/`、6 大分类知识库（`/knowledge/airport/`、`/protocol/`、`/clients/`、`/subscribe/`、`/network/`、`/troubleshooting/`）、80 问 `/faq/` 以及首页 `FAQPage` JSON-LD。
- **可吸收点**：知识库六大分类架构、套餐价格中心与品牌横向对比、FAQPage 结构化数据应用。

---

## 3. 对「梯子优选（tizipick.blog）」的战略启示

1. **品牌去重与差异化**：竞品中已有站点使用“机场优选”或纯“机场”叙事，而本项目正式中文品牌为**「梯子优选」**，核心主题聚焦 **2026–2027 梯子推荐**，应建立独有的「梯子推荐 + 机场品牌数据库 + 网络技术百科」三层漏斗。
2. **克制与真实性原则**：严格遵守不虚构测速、不虚构排名、不虚构缺失价格/优惠码的工程纪律；仅针对「边缘节点」做首页第一重点商业展示，其余 11 家按指定顺序客观收录。
3. **技术 SEO 标配**：采用 Astro 静态优先生成 + Pagefind 全文搜索 + XML/HTML Sitemap + RSS + 按页面类型精准注入 JSON-LD（`Organization`、`WebSite`、`BreadcrumbList`、`Article`、`FAQPage`、`ItemList`、`HowTo`）。
