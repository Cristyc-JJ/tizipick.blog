# 12 家机场品牌资料核验与缺失字段内部审计报告（Phase 02）

> 核验时间：2026-12-12  
> 核验原则：严格以实际访问官方入口所得证据为准，**绝不编造**未公开确认的价格、优惠码、流量额度、节点数、延迟或测速评分。公开页面仅展示已核实字段，缺失字段由本报告记录，供后续人工登录各品牌后台补充。

---

## 1. 官网入口 URL 核验结果（12 家全量）

| 序号 | 品牌名称 | 正式启用入口 | HTTP 状态 | 页面标题 | 特殊核验说明 |
| --- | --- | --- | --- | --- | --- |
| 01 | **边缘节点** | `https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9` | 200 | `edgenova 线路检测` | 唯一重点商业展示品牌 |
| 02 | 极连云 | `https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5` | 200 | `线路检测` | 保留原始参数 |
| 03 | 光年梯 | `https://Rumors.gntaff.com/#/?code=5bgItxnH` | 200 | `线路检测` | 保留原始参数 |
| 04 | 速界 | `https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY` | 200 | `速界 线路检测` | 保留原始参数 |
| 05 | 快狸 | `https://yj2081.kuailiaff.com/#/register?code=531W9eSU` | 200 | `快狸 线路检测` | 保留原始参数 |
| 06 | 可信云 | `https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx` | 200 | `可信云 线路检测` | 保留原始参数 |
| 07 | 云界线 | `https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT` | 200 | `线路检测` | 原始输入含异常斜杠 `https\:/`，已实测验证 `https://` 候选地址有效 |
| 08 | 大佬云 | `https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf` | 200 | `大佬云线路检测` | 保留原始参数 |
| 09 | 环球梯 | `https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF` | 200 | `环球梯线路线路检测` | 保留原始参数 |
| 10 | 闪电鼠 | `https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9` | 200 | `闪电鼠线路检测` | 保留原始参数 |
| 11 | 榴莲云 | `https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v` | 200 | `榴莲云线路检测` | 原始 HTTP 地址握手超时；实测 HTTPS 地址返回 200，已正式启用 HTTPS 并记录原址 |
| 12 | 神行加速 | `https://fugui0077.shenxingaff.com/#/?code=5L345JjO` | 200 | `线路检测` | 保留原始参数 |

---

## 2. 待人工登录后补充的缺失字段清单

由于上述 12 家官方入口均为「线路检测」SPA 网关页面，未在未登录态公开展示套餐报价与内部公告，以下字段当前留空（公开页面已做优雅隐藏，不显示“未知/待核实”字样）：

1. **套餐价格与流量字段（全 12 家）**：
   - 套餐名称、月付价格、季付价格、半年付价格、年付价格、一次性套餐价格
   - 月度流量、一次性流量、流量倍率（如 1.0x / 2.0x）
2. **线路与节点细节（全 12 家）**：
   - 具体节点覆盖国家/地区清单
   - 明确线路架构（IEPL / IPLC / CN2 GIA / BGP 中转等官方公告口径）
   - 明确支持的单协议列表（VLESS / Trojan / Shadowsocks / Hysteria2 等）
3. **规则与服务条款（全 12 家）**：
   - 多设备同时在线数量上限
   - AI 工具（ChatGPT / Gemini）及流媒体解锁官方说明
   - 官方客服渠道（工单 / Telegram / 在线客服）与退款规则

> **人工补充方式**：后续人工登录各品牌官方控制台后，只需编辑 `src/data/brands/index.ts` 中对应品牌的 `plans`、`regions`、`lineArchitecture`、`protocols`、`deviceLimit`、`refundPolicy` 等字段，全站首页、品牌库、品牌详情页、套餐比较中心与对比工具将自动同步展示。
