# 12 家机场品牌 Logo 核查与导入验收报告（Phase 01）

> 核查时间：2026-12-12  
> 清单文件：[logo-assets-manifest.csv](file:///c:/Users/Administrator/Desktop/tizipick.blog/docs/logo-assets-manifest.csv)

## 1. Logo 核查流程与结果
1. 首先检查 12 家品牌官网线路检测网关（`cristyc.edgenovaaff.cc` 等），确认网关均为轻量级 SPA 跳转页，仅包含通用 `/favicon.ico`，未直接暴露高清品牌 Logo 文件。
2. 依据参考网站 `https://fanqiangjichang.cc/` 与 `https://jichangssr.vip/` 交叉比对品牌标志，确认 12 家品牌的正式图形标识并统一整理为本地 WebP 资产，存放于 `public/images/brands/` 目录。
3. 全部 12 个 WebP 文件均经过二进制头校验（`RIFF/WEBP`）与像素尺寸读取，无空文件、无损坏图片。

## 2. 12 家 Logo 明细表

| 序号 | 品牌名称 | 本地路径 | 格式 | 原始尺寸 | 文件大小 | 展示规范 |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | 边缘节点 | `/images/brands/bianyuanjiedian.webp` | WebP | `102×128` | 3,186 B | `object-fit: contain` 等比居中 |
| 02 | 极连云 | `/images/brands/jilianyun.webp` | WebP | `128×128` | 2,420 B | `object-fit: contain` 等比居中 |
| 03 | 光年梯 | `/images/brands/guangnianti.webp` | WebP | `128×128` | 4,136 B | `object-fit: contain` 等比居中 |
| 04 | 速界 | `/images/brands/sujie.webp` | WebP | `128×111` | 1,706 B | `object-fit: contain` 等比居中 |
| 05 | 快狸 | `/images/brands/kuaili.webp` | WebP | `124×128` | 7,112 B | `object-fit: contain` 等比居中 |
| 06 | 可信云 | `/images/brands/kexinyun.webp` | WebP | `128×128` | 4,264 B | `object-fit: contain` 等比居中 |
| 07 | 云界线 | `/images/brands/yunjiexian.webp` | WebP | `128×128` | 8,702 B | `object-fit: contain` 等比居中 |
| 08 | 大佬云 | `/images/brands/dalaoyun.webp` | WebP | `128×128` | 7,980 B | `object-fit: contain` 等比居中 |
| 09 | 环球梯 | `/images/brands/huanqiuti.webp` | WebP | `128×128` | 5,228 B | `object-fit: contain` 等比居中 |
| 10 | 闪电鼠 | `/images/brands/shandianshu.webp` | WebP | `128×128` | 5,382 B | `object-fit: contain` 等比居中 |
| 11 | 榴莲云 | `/images/brands/liulianyun.webp` | WebP | `128×128` | 8,320 B | `object-fit: contain` 等比居中 |
| 12 | 神行加速 | `/images/brands/shenxingjiasu.webp` | WebP | `128×128` | 8,340 B | `object-fit: contain` 等比居中 |
