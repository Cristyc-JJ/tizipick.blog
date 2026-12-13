# 全站内部链接体系（Topic Cluster Map）

## 1. 核心转化漏斗
- `首页 (/)` → `梯子推荐专题 (/tizi/)` → `机场品牌数据库 (/airports/)` → `边缘节点详情 (/airports/bianyuan-jiedian/)` → `官网注册入口`

## 2. 知识与工具闭环
- `网络知识库 (/knowledge/*)` ↔ `客户端教程 (/clients/*)` ↔ `故障排查 (/troubleshooting/)`
- `套餐价格中心 (/plans/)` ↔ `品牌横向对比 (/compare/)` ↔ `12 家品牌详情 (/airports/<slug>/)`
- 全部 26 篇原创文章（`/articles/<slug>/`）均配备右侧栏重点品牌入口、站内关联链接与文末 3 篇同主题推荐文章。

## 3. 全站内链自动化核验结果
- 经 `scripts/audit-site.mjs` 扫描 `dist/` 下 75 个 HTML 页面，共核验 **7,159 条站内链接**，断链数为 **0**。
