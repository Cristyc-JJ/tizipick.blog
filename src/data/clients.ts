export interface ClientGuide {
  slug: string;
  name: string;
  platforms: string;
  core: string;
  summary: string;
  highlights: string[];
  steps: { name: string; text: string }[];
  relatedArticles: { label: string; href: string }[];
}

export const CLIENTS: ClientGuide[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    platforms: 'Windows / macOS / Linux',
    core: 'Mihomo (Clash Meta)',
    summary: '目前桌面端生态最活跃的开源代理客户端，界面简洁现代，内置 Mihomo 内核，支持一键系统代理、TUN 虚拟网卡模式与规则集自动更新。',
    highlights: [
      '支持 Windows x64/ARM64 及 macOS Apple Silicon 原生运行',
      '支持 TUN 模式接管终端命令行、Docker 与桌面应用流量',
      '内置订阅定时更新与节点延迟测速面板',
    ],
    steps: [
      { name: '安装客户端', text: '从官方 GitHub Release 下载对应系统架构的 Clash Verge Rev 安装包并完成安装。' },
      { name: '导入机场订阅', text: '登录机场官网（如边缘节点控制台）复制 Clash 订阅链接，粘贴至左侧「订阅」栏并点击导入。' },
      { name: '开启系统代理或 TUN 模式', text: '选中激活已导入的配置，在「设置」中开启「系统代理」即可开始使用。' },
    ],
    relatedArticles: [
      { label: 'Windows 客户端订阅格式兼容清单', href: '/articles/lt-35-windows-client-sub-formats/' },
      { label: 'macOS 客户端订阅格式兼容清单', href: '/articles/lt-36-macos-client-sub-formats/' },
      { label: '四端订阅兼容矩阵（支柱）', href: '/articles/pillar-07-device-subscription-matrix/' },
    ],
  },
  {
    slug: 'mihomo',
    name: 'Mihomo',
    platforms: '跨平台核心内核（Windows / macOS / Linux / Android）',
    core: 'Mihomo 内核',
    summary: '原 Clash Meta 内核正式更名后的项目，是目前主流开源代理客户端的底层引擎，原生兼容 VLESS、REALITY、Hysteria2、TUIC 等现代协议。',
    highlights: [
      '全面支持现代 TLS/QUIC 代理协议与 GeoSite 规则集',
      '支持 Fake-IP 与 Redir-Host 双 DNS 解析模式',
      '被 Clash Verge Rev、FlClash 等桌面与移动客户端广泛采用',
    ],
    steps: [
      { name: '选择上层图形界面', text: '普通用户无需单独运行命令行内核，建议直接安装基于 Mihomo 的 Clash Verge Rev 或 FlClash。' },
      { name: '核对内核版本', text: '在客户端「设置 → Clash 内核」中确认当前启用的是 Mihomo 最新稳定版本。' },
      { name: '导入兼容订阅', text: '粘贴机场提供的 Clash/Mihomo 订阅链接即可自动识别 VLESS 与 Hysteria2 节点。' },
    ],
    relatedArticles: [
      { label: '代理协议与客户端支持范围核对', href: '/articles/lt-31-matching-protocols-to-clients/' },
      { label: '四端订阅兼容矩阵（支柱）', href: '/articles/pillar-07-device-subscription-matrix/' },
    ],
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    platforms: 'iOS / iPadOS / visionOS',
    core: '独立原生内核',
    summary: 'iPhone 与 iPad 平台装机率最高的轻量代理工具，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2 等全主流协议与模块化分流规则。',
    highlights: [
      'App Store 正版一次性买断，极省电且后台稳定',
      '支持「配置（Config）」智能分流，国内 App 自动直连',
      '支持一键延迟测试、订阅自动更新与节点分组',
    ],
    steps: [
      { name: '获取正版应用', text: '使用非中国大陆区 Apple ID 在 App Store 搜索并下载 Shadowrocket。' },
      { name: '添加订阅链接', text: '点击首页右上角「+」，类型选择 Subscribe，粘贴机场官网复制的订阅 URL 并保存。' },
      { name: '设置全局路由为配置', text: '将首页「全局路由」设为「配置」，选中节点后打开顶部开关并允许添加系统 VPN 配置。' },
    ],
    relatedArticles: [
      { label: 'iPhone 订阅格式核对清单', href: '/articles/lt-37-iphone-subscription-checklist/' },
      { label: '订阅链接与注册链接区别', href: '/articles/lt-33-subscription-vs-signup-links/' },
    ],
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    platforms: 'Windows / Linux',
    core: 'Xray-core / sing-box / Mihomo 多内核',
    summary: 'Windows 平台历史悠久、功能极强的开源代理客户端，支持在同一界面内灵活切换 Xray-core、sing-box 与 Mihomo 多种底层内核。',
    highlights: [
      '绿色免安装解压即用，资源占用极低',
      '支持 Xray-core 与 sing-box 多内核无缝切换',
      '适合需要精细查看路由日志与单节点参数的 Windows 用户',
    ],
    steps: [
      { name: '下载完整包', text: '从官方 GitHub Release 下载包含核心文件的 v2rayN-windows-64 压缩包并解压。' },
      { name: '添加订阅分组', text: '点击顶部「订阅分组 → 订阅分组设置 → 添加」，填入机场订阅链接后点击「更新全部订阅」。' },
      { name: '启用系统代理', text: '在底部状态栏选择「自动配置系统代理」与「绕过大陆」路由规则即可。' },
    ],
    relatedArticles: [
      { label: 'Windows 客户端订阅格式兼容清单', href: '/articles/lt-35-windows-client-sub-formats/' },
      { label: '订阅链接失效与套餐到期区分', href: '/articles/lt-40-expired-sub-link-vs-expired-plan/' },
    ],
  },
  {
    slug: 'flclash',
    name: 'FlClash',
    platforms: 'Windows / macOS / Linux / Android',
    core: 'Mihomo 内核',
    summary: '基于 Flutter 构建的新一代跨平台开源代理客户端，在电脑和 Android 手机上提供高度一致的 Material 界面与 Mihomo 内核能力。',
    highlights: [
      '一套界面逻辑覆盖 Windows、macOS 与 Android',
      '支持配置云备份、规则分流与 Android 分应用代理',
      '启动轻量，操作路径对新手十分友好',
    ],
    steps: [
      { name: '安装对应平台版本', text: '根据设备系统下载 Windows、macOS 或 Android APK 安装包。' },
      { name: '导入配置订阅', text: '进入「配置」页点击右下角添加按钮，选择「通过 URL 导入」并粘贴订阅地址。' },
      { name: '开启代理开关', text: '返回仪表盘页面打开主开关，Android 端可在设置中按需勾选分应用代理。' },
    ],
    relatedArticles: [
      { label: 'Android 客户端订阅格式核对清单', href: '/articles/lt-38-android-client-sub-checklist/' },
      { label: 'Windows 客户端订阅格式兼容清单', href: '/articles/lt-35-windows-client-sub-formats/' },
    ],
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    platforms: 'Windows / macOS / iOS / Android / Linux',
    core: 'sing-box 通用内核',
    summary: '新一代高性能通用代理平台，以极低的内存占用和高度统一的 JSON 规则集架构著称，提供官方 App Store / Google Play 图形客户端。',
    highlights: [
      '全平台官方客户端统一支持（含 iOS/macOS App Store）',
      '原生支持最新网络协议与高效二进制 SRS 规则集',
      '适合对内存占用与全平台配置一致性要求高的进阶用户',
    ],
    steps: [
      { name: '获取官方客户端', text: '在对应平台应用商店或官方发布页安装 sing-box 客户端。' },
      { name: '导入 sing-box 格式订阅', text: '在机场官网选择 sing-box 专用订阅链接，或通过支持 sing-box 的订阅配置导入 Profiles。' },
      { name: '启动 TUN 服务', text: '在 Dashboard 启用服务开关即可全局接管与智能分流。' },
    ],
    relatedArticles: [
      { label: 'macOS 客户端订阅格式兼容清单', href: '/articles/lt-36-macos-client-sub-formats/' },
      { label: '代理协议与客户端支持范围核对', href: '/articles/lt-31-matching-protocols-to-clients/' },
    ],
  },
];
