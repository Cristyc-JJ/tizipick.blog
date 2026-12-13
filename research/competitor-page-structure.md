# 竞品页面结构与 URL 架构分析（Phase 00）

## 1. 一级与二级导航对比

| 站点 | 一级导航数量 | 核心栏目结构 | 信任/合规页 |
| --- | --- | --- | --- |
| **jichangpai.com** | 5 项 | 工作台、指南、工具、评测方法、搜索 | 关于、编辑政策、来源政策、隐私、免责声明、联系 |
| **jichangyouxuan.blog** | 9 项 | 首页、购买指南、机场图鉴、价格比较、排行榜、优惠码、按预算选、文章、搜索 | 底部政策与导航链接 |
| **airpick.co** | 10 项 | 机场推荐、VPN 选型、Clash 专区、节点测速、梯子推荐、免费资源、使用教程、品牌库、故障自查、关于 | `/about` |
| **fanqiangjichang.cc** | 7 项 | 首页、机场推荐、机场排行榜（下拉 5 项）、品牌评测、套餐价格、知识库（下拉 4 项）、FAQ | 页脚条款与说明 |
| **jichangssr.vip** | 7 项 | 首页、机场推荐、机场排行榜、品牌评测、机场知识库（下拉 6 类）、FAQ 常见问题、关于我们 | 联系与纠错反馈 |

---

## 2. URL 目录结构模式

1. **品牌详情页模式**：
   - `jichangyouxuan.blog`: `/airports/<brand-slug>/`
   - `jichangssr.vip`: `/airports/<brand-slug>/`
   - `fanqiangjichang.cc`: `/brands/<brand-slug>/`
   - **梯子优选采用方案**：`/airports/<brand-slug>/`（语义最直观，兼顾「机场品牌库」与「品牌评测」双重意图）。

2. **专题集群模式**：
   - `airpick.co` 使用深层三级目录 `/airport/price/cheap/<article>`，虽然主题隔离清晰，但 URL 过深。
   - **梯子优选采用方案**：扁平化 1–2 级语义路径：
     - 梯子推荐专题：`/tizi/`、`/tizi/2026/`、`/tizi/2027/`、`/tizi/guide/`、`/tizi/cheap/`、`/tizi/value/`
     - 机场品牌库与详情：`/airports/`、`/airports/recommend/`、`/airports/<slug>/`
     - 套餐与对比：`/plans/`、`/compare/`
     - 客户端教程：`/clients/`、`/clients/<client-slug>/`
     - 网络知识库：`/knowledge/`、`/knowledge/<category>/`、`/articles/<slug>/`
     - 故障排查：`/troubleshooting/`
     - FAQ 与站点治理：`/faq/`、`/about/`、`/privacy/`、`/terms/`、`/disclaimer/`、`/corrections/`、`/changelog/`、`/sitemap/`

---

## 3. 品牌详情页与套餐表结构共性

通过研究 `jichangyouxuan.blog`、`fanqiangjichang.cc` 和 `jichangssr.vip`，成熟的品牌详情页通常包含：
1. **品牌头部概览**：官方 Logo、中文名、定位标签、官网注册直达按钮、最后核验时间。
2. **核心参数速览表**：线路架构、代理协议、多设备限制、AI/流媒体兼容、客服与退款规则。
3. **套餐价格矩阵**：按付款周期（月付 → 季付 → 半年付 → 年付 → 一次性）分档展示流量、价格、倍率。
4. **优势、局限与适用场景**：客观说明优缺点与适合人群，避免绝对化营销词。
5. **客户端支持与教程内链**：直接关联 Clash Verge Rev、Mihomo、Shadowrocket、v2rayN、FlClash、sing-box。
6. **品牌专属 FAQ + 同类品牌内链**：解决购买前顾虑并形成站内闭环。
