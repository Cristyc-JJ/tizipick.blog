import type { ArticleItem } from './types';

export const ARTICLES_PART_2: ArticleItem[] = [
  {
    slug: 'traffic-multiplier-explained',
    title: '流量倍率是什么意思？1.0x、1.5x 与 2.0x 节点消耗计算方法',
    seoTitle: '机场流量倍率是什么意思？计算公式与避坑指南 | 梯子优选',
    description: '详细解释机场节点名称中常见的 0.5x、1.0x、2.0x、5.0x 流量倍率含义，以及如何避免高倍率节点提前耗尽月度流量。',
    category: 'guides',
    categoryLabel: '计费规则',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-12',
    readingMinutes: 5,
    summary: '买了 200GB 套餐却在几天内用完？很可能是误用了高倍率节点。看懂流量倍率是控制使用成本的关键。',
    sections: [
      {
        heading: '一、流量倍率的计费公式',
        paragraphs: [
          '实际扣除流量 = 真实网络传输流量 × 节点倍率。例如，1.0x 节点传输 10GB 扣除 10GB；2.0x 节点传输 10GB 扣除 20GB；而 0.5x 节点传输 10GB 仅扣除 5GB。',
        ],
      },
      {
        heading: '二、为什么不同节点倍率不同？',
        paragraphs: [
          '机场通常会在高成本专线（如 IEPL/IPLC 或冷门高价地区落地节点）上设置 1.5x–3.0x 倍率以平衡带宽成本，而普通中转或美西、欧洲等大带宽节点则多为 1.0x 甚至 0.5x。',
        ],
      },
    ],
    relatedLinks: [
      { label: '如何判断套餐实际可用流量', href: '/articles/how-to-calculate-effective-traffic/' },
      { label: '套餐价格对比中心', href: '/plans/' },
    ],
    faqs: [
      {
        question: '客户端自动测速会选到高倍率节点吗？',
        answer: '会的。如果未按倍率分组，URL-Test 自动选择可能会把你切换到高倍率低延迟节点，建议日常分流优先选择明确标注 1.0x 的节点组。',
      },
    ],
  },
  {
    slug: 'monthly-annual-onetime-plan-guide',
    title: '月付、年付与一次性流量包怎么选择？不同周期风险与成本对比',
    seoTitle: '梯子月付、年付与一次性流量包怎么选？ | 梯子优选',
    description: '对比月付、季付、半年付、年付和一次性不限时流量包的优缺点，建立低风险、同口径的付费决策框架。',
    category: 'guides',
    categoryLabel: '选购指南',
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-12',
    readingMinutes: 6,
    summary: '年付虽然平均每月成本更低，但也伴随着更高的周期锁定风险。本文帮你根据自身使用频率做出合理选择。',
    sections: [
      {
        heading: '一、月付：最稳妥的试错与验证周期',
        paragraphs: [
          '对于任何新接触的机场品牌，月付都是首选起点。它让你只承担一个月的试错成本，充分验证晚高峰速度、客服响应速度与客户端订阅稳定性。',
        ],
      },
      {
        heading: '二、季付/半年付/年付：适合已验证稳定后的长期用户',
        paragraphs: [
          '当你连续使用某家服务 2–3 个月且体验稳定，再考虑季付、半年付或年付以降低长期分摊成本。切忌在未实测前直接购买多年付套餐。',
        ],
      },
      {
        heading: '三、一次性流量包：低频刚需与备用线路优选',
        paragraphs: [
          '如果你每月只消耗 5GB–15GB 流量（例如仅偶尔查文献或作为主机场之外的应急备用梯子），不限时间或超长有效期的一次性流量包往往比每月固定扣费更划算。',
        ],
      },
    ],
    relatedLinks: [
      { label: '套餐价格中心', href: '/plans/' },
      { label: '购买前必查 6 项清单', href: '/articles/pre-purchase-checklist-for-proxy/' },
    ],
    faqs: [
      {
        question: '可以将年付折算的每月价格直接和月付价格比吗？',
        answer: '不建议混为一谈。同口径比较应先看清各自周期的总价、资金占用与灵活性，梯子优选的套餐中心严格按月付→季付→半年付→年付→一次性分栏展示。',
      },
    ],
  },
  {
    slug: 'clash-verge-rev-complete-guide',
    title: 'Clash Verge Rev 完整使用教程：下载安装、订阅导入与 TUN 模式',
    seoTitle: 'Clash Verge Rev 完整使用教程（Windows/macOS） | 梯子优选',
    description: '手把手教学 Clash Verge Rev（基于 Mihomo 内核）的安装准备、订阅配置导入、系统代理开启与 TUN 虚拟网卡模式切换。',
    category: 'clients',
    categoryLabel: '客户端教程',
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-12',
    readingMinutes: 8,
    summary: 'Clash Verge Rev 是目前 Windows 与 macOS 桌面端最活跃的开源代理客户端之一，内置 Mihomo 内核，界面清晰且规则生态成熟。',
    sections: [
      {
        heading: '一、基础安装与内核准备',
        paragraphs: [
          '从官方 GitHub Release 页面获取对应系统架构的安装包（Windows x64 / macOS Apple Silicon 或 Intel）。安装完成后首次启动，建议先在「设置」中确认内核为 Mihomo（Clash Meta）。',
        ],
      },
      {
        heading: '二、导入订阅并开启系统代理',
        paragraphs: [
          '进入左侧「订阅」页面，将从机场官网控制台复制的订阅链接粘贴至顶部输入框并点击「导入」。导入成功后选中该配置文件，随后在「设置」中打开「系统代理」开关，即可开始通过「代理」页选择节点。',
        ],
      },
      {
        heading: '三、什么时候需要开启 TUN 模式？',
        paragraphs: [
          '普通系统代理只接管遵循系统代理设置的浏览器与部分应用；对于终端命令行（Git/curl/npm）、游戏或部分不读取系统代理的桌面软件，需要开启「TUN 模式」（需安装服务模式或管理员权限）接管底层流量。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Clash Verge Rev 专题页', href: '/clients/clash-verge-rev/' },
      { label: 'Clash Verge Rev 如何导入订阅？', href: '/articles/clash-verge-rev-subscription-import/' },
      { label: 'Mihomo 内核与 Clash 的关系', href: '/articles/mihomo-core-and-clash-relationship/' },
    ],
    faqs: [
      {
        question: 'Clash Verge Rev 开启系统代理后浏览器还是打不开网页？',
        answer: '请检查是否同时开启了其他 VPN 或浏览器代理扩展插件造成端口冲突，并尝试在「代理」页手动测速切换一个可用节点。',
      },
    ],
  },
  {
    slug: 'clash-verge-rev-subscription-import',
    title: 'Clash Verge Rev 如何导入订阅？一键导入、手动粘贴与定时更新',
    seoTitle: 'Clash Verge Rev 如何导入订阅？图文步骤与失败排查 | 梯子优选',
    description: '详解 Clash Verge Rev 导入机场订阅的三种方式、UA 伪装设置与订阅更新失败的常见解决方法。',
    category: 'clients',
    categoryLabel: '客户端教程',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-12',
    readingMinutes: 5,
    summary: '正确导入订阅并配置自动更新间隔，可以确保机场节点变动时客户端始终保持最新可用列表。',
    sections: [
      {
        heading: '一、标准手动粘贴导入步骤',
        paragraphs: [
          '1. 登录机场官网控制台，点击「复制订阅链接」（建议选择 Clash 专用订阅格式）。',
          '2. 打开 Clash Verge Rev → 左侧「订阅」→ 顶部输入框粘贴链接 → 点击「导入」。',
          '3. 点击新生成的配置卡片使其处于激活高亮状态，随后即可在「代理」页看到节点列表。',
        ],
      },
      {
        heading: '二、配置定时更新与排错技巧',
        paragraphs: [
          '右键点击订阅卡片选择「编辑信息」，可设置每 12 或 24 小时自动更新一次。如果导入时提示超时或解析失败，建议先确认本地网络未开启其他代理冲突，或在「设置」中检查订阅 User-Agent 是否被机场拦截。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Clash Verge Rev 完整使用教程', href: '/articles/clash-verge-rev-complete-guide/' },
      { label: '订阅更新失败与故障排查', href: '/troubleshooting/' },
    ],
    faqs: [
      {
        question: '一键导入没反应怎么办？',
        answer: '浏览器拦截自定义协议唤醒时，直接复制订阅 URL 字符串回到 Clash Verge Rev 手动粘贴导入是最稳妥的做法。',
      },
    ],
  },
  {
    slug: 'mihomo-core-and-clash-relationship',
    title: 'Mihomo 内核与 Clash 的关系：为什么主流客户端都在用 Mihomo',
    seoTitle: 'Mihomo 内核与 Clash 的关系解析 | 梯子优选',
    description: '梳理 Clash 原版归档后，Clash Meta 更名为 Mihomo 的技术演进，以及它对 VLESS、REALITY、Hysteria2 等新协议的支持优势。',
    category: 'clients',
    categoryLabel: '客户端内核',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-12',
    readingMinutes: 5,
    summary: '很多教程里同时出现 Clash、Clash Meta 和 Mihomo 三个词，它们其实是同一技术脉络下的演进关系。',
    sections: [
      {
        heading: '一、从 Clash 到 Clash Meta 再到 Mihomo',
        paragraphs: [
          '原版 Clash 内核停止维护后，社区分支 Clash Meta 凭借更强的协议支持成为主流，随后正式更名为 Mihomo 内核。目前 Clash Verge Rev、FlClash 等活跃客户端底层均基于 Mihomo。',
        ],
      },
      {
        heading: '二、Mihomo 的核心协议与规则优势',
        paragraphs: [
          '相比早期内核，Mihomo 原生支持 VLESS-REALITY、Hysteria2、TUIC、WireGuard 出站以及更高效灵活的 GeoSite / Rule-Set 规则集分流，大幅降低了内存占用与配置门槛。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Mihomo 专题页', href: '/clients/mihomo/' },
      { label: 'FlClash 客户端教程', href: '/clients/flclash/' },
    ],
    faqs: [
      {
        question: '旧版 Clash 订阅配置文件能直接给 Mihomo 用吗？',
        answer: '绝大多数基础 YAML 订阅可以直接兼容，但若要使用 VLESS 或 Hysteria2 等新协议节点，必须使用支持 Mihomo 内核的新版客户端。',
      },
    ],
  },
  {
    slug: 'shadowrocket-ios-guide',
    title: 'iPhone Shadowrocket（小火箭）使用教程：订阅导入与规则分流设置',
    seoTitle: 'iPhone Shadowrocket（小火箭）使用教程 | 梯子优选',
    description: '针对 iOS 与 iPadOS 用户的 Shadowrocket 完整入门指南，覆盖外区账号获取、订阅导入、全局路由（配置/代理）选择与延迟测试。',
    category: 'clients',
    categoryLabel: '客户端教程',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-12',
    readingMinutes: 6,
    summary: 'Shadowrocket（俗称小火箭）是 iPhone 与 iPad 平台上最稳定、轻量的代理客户端之一，支持主流全协议与精细分流规则。',
    sections: [
      {
        heading: '一、下载准备与订阅添加',
        paragraphs: [
          'iOS 端需使用非中国大陆区 Apple ID 在 App Store 购买并下载正版 Shadowrocket（谨防仿冒软件）。安装后打开首页右上角「+」号，类型选择「Subscribe」，将机场官网复制的订阅链接粘贴到 URL 栏并保存。',
        ],
      },
      {
        heading: '二、全局路由选择「配置」实现智能分流',
        paragraphs: [
          '在 Shadowrocket 首页将「全局路由」设置为「配置（Config）」，软件会根据内置或下发的规则自动判断国内直连、海外走代理。最后选中合适节点并打开顶部开关，首次连接需允许系统添加 VPN 配置。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Shadowrocket 专题页', href: '/clients/shadowrocket/' },
      { label: '节点连接超时如何排查？', href: '/articles/node-connection-timeout-troubleshooting/' },
    ],
    faqs: [
      {
        question: '小火箭打开开关后国内 App 变慢怎么办？',
        answer: '请检查首页「全局路由」是否误选成了「代理（Proxy）」全局模式，将其改回「配置（Config）」即可恢复国内直连。',
      },
    ],
  },
  {
    slug: 'windows-proxy-client-guide',
    title: 'Windows 代理客户端使用指南：Clash Verge Rev、v2rayN 与 FlClash 怎么选',
    seoTitle: 'Windows 代理客户端使用指南与对比 | 梯子优选',
    description: '对比 Windows 平台三大主流开源代理客户端 Clash Verge Rev、v2rayN 与 FlClash 的内核特性、界面体验与适用人群。',
    category: 'clients',
    categoryLabel: '平台指南',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-12',
    readingMinutes: 6,
    summary: 'Windows 用户选择客户端时，应根据自己对分流规则、命令行代理（TUN）和内存占用的需求来挑选，而不必盲目跟风。',
    sections: [
      {
        heading: '一、三大主流客户端定位对比',
        paragraphs: [
          '1. Clash Verge Rev：界面现代，基于 Mihomo 内核，适合绝大多数需要自动分流、规则组管理与一键 TUN 模式的日常用户。',
          '2. v2rayN：历史悠久且支持 Xray-core / sing-box / Mihomo 多内核切换，适合习惯传统列表视图与多内核调试的进阶用户。',
          '3. FlClash：基于 Flutter 开发，跨平台界面一致，启动轻量，适合追求简洁体验的桌面与移动端用户。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'v2rayN 专题页', href: '/clients/v2rayn/' },
      { label: 'Clash Verge Rev 专题页', href: '/clients/clash-verge-rev/' },
      { label: 'FlClash 专题页', href: '/clients/flclash/' },
    ],
    faqs: [
      {
        question: 'Windows 上可以同时装两个客户端吗？',
        answer: '可以安装，但切勿同时开启两个客户端的系统代理或 TUN 模式，否则会发生本地端口（如 7897/10808）冲突导致断网。',
      },
    ],
  },
  {
    slug: 'macos-proxy-client-guide',
    title: 'macOS 代理客户端使用指南：Apple Silicon 适配、系统代理与终端配置',
    seoTitle: 'macOS 代理客户端使用指南（M 系列芯片适配） | 梯子优选',
    description: '介绍 macOS（Intel 与 M1–M4 芯片）下 Clash Verge Rev、FlClash 与 sing-box 的配置要点，及 Terminal 终端代理环境变量设置。',
    category: 'clients',
    categoryLabel: '平台指南',
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-12',
    readingMinutes: 6,
    summary: '在 macOS 上使用代理时，除了浏览器外，开发者经常还需要让 Terminal、Homebrew 和 Docker 顺利走代理通道。',
    sections: [
      {
        heading: '一、选择原生 ARM64 安装包',
        paragraphs: [
          '使用 Apple Silicon（M 系列芯片）的 Mac 用户，下载 Clash Verge Rev 或 FlClash 时请务必选择 `aarch64` / `arm64` 版本，避免通过 Rosetta 转译带来的额外能耗。',
        ],
      },
      {
        heading: '二、让 macOS 终端命令行走代理',
        paragraphs: [
          '开启系统代理后，部分终端工具不会自动读取系统设置。你可以在客户端复制终端代理命令（如 `export https_proxy=http://127.0.0.1:7897`），或直接启用客户端的 TUN 模式全局接管终端流量。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Clash Verge Rev 专题页', href: '/clients/clash-verge-rev/' },
      { label: 'sing-box 专题页', href: '/clients/sing-box/' },
    ],
    faqs: [
      {
        question: 'macOS 提示“已损坏，无法打开”怎么办？',
        answer: '这是 macOS Gatekeeper 对未公证开源软件的常见拦截提示，可在「系统设置 → 隐私与安全性」中点击允许打开，或确认从官方 GitHub Release 下载。',
      },
    ],
  },
  {
    slug: 'android-proxy-client-guide',
    title: 'Android 客户端选择指南：FlClash、Clash Meta 与 sing-box 对比',
    seoTitle: 'Android 安卓代理客户端选择指南 | 梯子优选',
    description: '面向 Android 手机用户的客户端选型建议，解析后台保活、分应用代理（Per-App Proxy）与电池优化设置。',
    category: 'clients',
    categoryLabel: '平台指南',
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-12',
    readingMinutes: 5,
    summary: 'Android 系统拥有灵活的 VPN 服务权限与分应用代理能力，选对客户端与电池白名单设置可大幅减少断连。',
    sections: [
      {
        heading: '一、Android 推荐客户端',
        paragraphs: [
          'Android 用户目前可优先选择 FlClash（界面直观、Mihomo 内核）、Clash Meta for Android 或官方 sing-box 客户端。它们均支持一键导入标准订阅链接与分应用代理。',
        ],
      },
      {
        heading: '二、防止后台被系统杀死的设置',
        paragraphs: [
          '国产 Android 定制系统（MIUI/HyperOS、ColorOS、HarmonyOS 等）在锁屏后容易清理后台代理进程。建议在系统「电池优化」中将代理客户端设为「不限制」，并在多任务视图中锁定该应用。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'FlClash 专题页', href: '/clients/flclash/' },
      { label: '客户端教程总览', href: '/clients/' },
    ],
    faqs: [
      {
        question: 'Android 上分应用代理有什么用？',
        answer: '你可以指定只有特定浏览器、海外社交或 AI App 走代理，其余国内支付和本地应用完全绕过 VPN 通道，既省电又稳定。',
      },
    ],
  },
];
