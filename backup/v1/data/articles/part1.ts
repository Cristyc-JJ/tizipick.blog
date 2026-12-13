import type { ArticleItem } from './types';

export const ARTICLES_PART_1: ArticleItem[] = [
  {
    slug: '2026-2027-tizi-buying-guide',
    title: '2026–2027 梯子推荐完整选购指南：从需求拆解到长期稳定评估',
    seoTitle: '2026–2027 梯子推荐完整选购指南 | 梯子优选',
    description: '系统梳理 2026–2027 年梯子推荐与选购核心维度：使用场景、月付试错、线路架构、流量倍率计算与客户端生态匹配。',
    category: 'guides',
    categoryLabel: '选购指南',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-12',
    readingMinutes: 8,
    summary: '面对市面上众多的代理服务，脱离自身使用场景谈“最强”没有意义。本文从需求拆解、计费周期、线路特征与客户端适配四个层面建立可核验的选购标准。',
    sections: [
      {
        heading: '一、先明确你的真实使用场景与月度流量',
        paragraphs: [
          '在筛选 2026–2027 年梯子服务前，第一步不是看宣传海报，而是估算每月实际需要的有效流量。仅用于检索技术文档、使用 ChatGPT 或 Gemini 等 AI 工具的轻度用户，通常每月 30GB–80GB 即可满足需求；如果涉及高频 1080p/4K 流媒体或大文件同步，则需要 150GB 以上额度。',
          '同时需要确认自己常用的终端数量：Windows、macOS、iPhone 与 Android 是否需要同时在线，避免购买后因设备数限制频繁掉线。',
        ],
        bullets: [
          '轻量查阅与 AI 辅助：优先关注低延迟与 IP 纯净度，流量需求适中。',
          '跨境办公与开发：优先关注晚高峰稳定性、连接成功率与客户端分流精度。',
          '多设备家庭或团队共享：重点核对官网控制台的在线设备上限与流量重置周期。',
        ],
      },
      {
        heading: '二、坚持“先月付试错，再考虑长期周期”',
        paragraphs: [
          '网络环境与节点负载具有动态变化特征。无论某个品牌口碑如何，首次接入都建议从月付套餐开始验证晚高峰（20:00–23:30）表现，确认本地宽带运营商（电信、联通、移动）的实际连通率后再决定是否续费或升级季付、年付。',
        ],
      },
      {
        heading: '三、核对客户端兼容与官网入口真实性',
        paragraphs: [
          '优先选择支持标准订阅格式（Clash / Mihomo / Shadowrocket / sing-box）的服务，不强绑定闭源私有客户端。通过梯子优选收录的 12 家品牌档案可直接核验官网注册入口，重点关注首页展示的边缘节点等支持主流全平台客户端的服务。',
        ],
      },
    ],
    relatedLinks: [
      { label: '查看 12 家机场品牌数据库', href: '/airports/' },
      { label: '边缘节点品牌完整档案', href: '/airports/bianyuan-jiedian/' },
      { label: '套餐价格对比中心', href: '/plans/' },
      { label: 'Clash Verge Rev 使用教程', href: '/clients/clash-verge-rev/' },
    ],
    faqs: [
      {
        question: '2026–2027 年选择梯子最容易踩的坑是什么？',
        answer: '最常见的是只看年付折算单价而忽略月付试错，以及未提前核对节点流量倍率，导致实际可用流量缩水。',
      },
      {
        question: '为什么不建议只看排行榜下单？',
        answer: '不同地区、不同宽带运营商对同一条线路的体验差异很大，排行榜只能作为筛选起点，最终仍需结合月付实测与自身客户端需求。',
      },
    ],
  },
  {
    slug: 'how-to-choose-tizi-for-beginners',
    title: '梯子怎么选？新手购买前需要了解的 7 个关键事项',
    seoTitle: '梯子怎么选？新手购买前必读 7 项要点 | 梯子优选',
    description: '面向初次接触网络代理的新手，拆解注册入口、订阅链接、流量倍率、客户端选择与退款规则等 7 个核心注意事项。',
    category: 'guides',
    categoryLabel: '选购指南',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-12',
    readingMinutes: 6,
    summary: '新手第一次购买梯子往往容易被“无限流量”“一键加速”等宣传词误导。掌握这 7 项基础概念，就能避开绝大多数消费陷阱。',
    sections: [
      {
        heading: '1. 区分机场订阅服务与传统客户端工具',
        paragraphs: [
          '梯子服务（机场）提供的是后端节点线路与订阅链接；Clash Verge Rev、Shadowrocket（小火箭）、v2rayN 等则是运行在你电脑或手机上的客户端软件。你需要先在机场官网开通套餐获取订阅地址，再导入客户端使用。',
        ],
      },
      {
        heading: '2. 务必看清流量倍率与重置日期',
        paragraphs: [
          '部分高成本专线节点会设置 1.5x 或 2.0x 的流量倍率。这意味着下载 1GB 文件会扣除 2GB 套餐流量。此外，需确认流量是按自然月 1 号重置，还是按购买日起每 30 天重置。',
        ],
      },
      {
        heading: '3. 提前准备对应平台的客户端',
        paragraphs: [
          'Windows 与 macOS 推荐使用 Clash Verge Rev 或 FlClash；iOS 端通常需要外区 Apple ID 下载 Shadowrocket；Android 端可选用 FlClash 或 Clash Meta 系客户端。',
        ],
      },
    ],
    relatedLinks: [
      { label: '梯子选购指南专题', href: '/tizi/guide/' },
      { label: '客户端教程总览', href: '/clients/' },
      { label: '什么是流量倍率？', href: '/articles/traffic-multiplier-explained/' },
    ],
    faqs: [
      {
        question: '新手第一次买应该选月付还是一次性流量包？',
        answer: '如果每天都会使用，建议先买一个月付基础档测试稳定性；如果只是偶尔查资料，可留意官网是否提供不限时的按量一次性流量包。',
      },
    ],
  },
  {
    slug: 'difference-between-tizi-and-vpn',
    title: '梯子与 VPN 有什么区别？协议原理、分流能力与适用场景对比',
    seoTitle: '梯子与 VPN 有什么区别？原理与分流深度对比 | 梯子优选',
    description: '详细解析“梯子”（机场代理）与传统 VPN 在网络协议、流量分流（Rule Mode）、延迟表现及多平台使用上的本质区别。',
    category: 'guides',
    categoryLabel: '基础概念',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-12',
    readingMinutes: 6,
    summary: '日常交流中很多人把“梯子”和“VPN”混为一谈，但在技术实现与实际体验上，现代代理机场与传统全局 VPN 存在显著差异。',
    sections: [
      {
        heading: '一、工作层级与加密协议差异',
        paragraphs: [
          '传统 VPN（如 OpenVPN、WireGuard、IPSec）通常在操作系统网络层建立虚拟网卡，默认接管设备全部流量；而现代机场“梯子”普遍采用 Shadowsocks、VMess、VLESS、Trojan、Hysteria2 等应用层或传输层代理协议，专为复杂跨境链路优化，抗干扰能力更强。',
        ],
      },
      {
        heading: '二、分流能力决定日常使用体验',
        paragraphs: [
          '机场订阅配合 Clash / Mihomo / sing-box 客户端后，可以通过规则集实现“国内网站直连、境外服务走代理”。这避免了打开国内视频、网银或微信时绕远路导致的卡顿，这是传统全局 VPN 很难精细做到的。',
        ],
      },
    ],
    relatedLinks: [
      { label: '代理协议百科', href: '/knowledge/protocol/' },
      { label: '订阅与分流机制', href: '/knowledge/subscribe/' },
      { label: '什么是机场服务？', href: '/articles/what-is-airport-proxy-service/' },
    ],
    faqs: [
      {
        question: '日常使用是选传统 VPN 还是机场梯子？',
        answer: '如果核心需求是国内网站直连、同时流畅访问海外学术、开发与 AI 工具，支持规则分流的机场梯子配合开源客户端通常更灵活高效。',
      },
    ],
  },
  {
    slug: 'what-is-airport-proxy-service',
    title: '机场服务是什么？订阅链接与代理节点的基本工作原理解析',
    seoTitle: '机场服务是什么？订阅链接与节点原理详解 | 梯子优选',
    description: '从零理解“机场”名称由来、节点服务器架构、订阅链接自动同步机制以及客户端如何完成流量转发。',
    category: 'guides',
    categoryLabel: '基础概念',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-12',
    readingMinutes: 5,
    summary: '为什么代理服务商被称为“机场”？订阅链接里到底包含什么数据？本文用通俗语言拆解完整技术链路。',
    sections: [
      {
        heading: '一、“机场”与“节点”的由来',
        paragraphs: [
          '早期 Shadowsocks 客户端图标是一架纸飞机，提供大量可用服务器（节点）供用户连接的服务商便被形象地称为“机场”。每个节点对应一台位于香港、新加坡、日本、美国等地的转发或落地服务器。',
        ],
      },
      {
        heading: '二、订阅链接（Subscription URL）的作用',
        paragraphs: [
          '早年用户需要手动一条条输入服务器 IP、端口和密码，一旦节点变更就全部失效。现代机场通过一个加密 HTTPS 订阅链接下发包含所有节点参数与分流规则的 YAML 或 JSON 配置，客户端只需点击“更新订阅”即可同步最新节点列表。',
        ],
      },
    ],
    relatedLinks: [
      { label: '机场品牌数据库（12 家）', href: '/airports/' },
      { label: '机场订阅链接管理指南', href: '/articles/airport-subscription-management/' },
    ],
    faqs: [
      {
        question: '订阅链接可以分享给其他人吗？',
        answer: '不可以。订阅链接包含你的账号鉴权凭据，泄露后会导致流量被他人盗用，甚至触发官网多设备限制导致封号。',
      },
    ],
  },
  {
    slug: 'edgenova-brand-introduction',
    title: '边缘节点完整品牌介绍：官方入口、客户端适配与使用指引',
    seoTitle: '边缘节点完整品牌介绍与官网注册入口 | 梯子优选',
    description: '全面梳理边缘节点（edgenova）品牌定位、已核验官网线路检测入口、主流客户端兼容情况及购买前核对要点。',
    category: 'brand',
    categoryLabel: '品牌档案',
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-12',
    readingMinutes: 6,
    summary: '作为梯子优选收录的首位重点展示品牌，本文客观汇总边缘节点（edgenova）已核验的官网入口、客户端生态与接入步骤，帮助用户安全完成注册与配置。',
    sections: [
      {
        heading: '一、边缘节点官方入口与核验状态',
        paragraphs: [
          '边缘节点（edgenova）通过官方线路检测网关提供注册与控制台登录服务。经梯子优选于 2026-12-12 实测，其官方注册入口返回 HTTP 200 正常响应，页面标题为「edgenova 线路检测」，可根据用户本地网络自动调度可用面板域名。',
        ],
      },
      {
        heading: '二、全平台客户端兼容能力',
        paragraphs: [
          '边缘节点采用标准机场订阅输出规范，兼容目前桌面与移动端最主流的开源及商业客户端，用户无需下载来路不明的闭源程序：',
        ],
        bullets: [
          'Windows / macOS：推荐使用 Clash Verge Rev、FlClash 或 v2rayN。',
          'iOS / iPadOS：推荐使用 Shadowrocket（小火箭）导入订阅。',
          'Android：推荐使用 FlClash、Clash Meta 系或 v2rayNG。',
        ],
      },
      {
        heading: '三、购买前建议在官网控制台核对的事项',
        paragraphs: [
          '由于机场套餐与节点状态会随运营策略动态调整，梯子优选不引用第三方过时报价。注册登录边缘节点官网后，建议直接在控制台「购买订阅」页核对：月付起购档位、每月流量额度、常用地区节点倍率以及工单/在线客服说明。',
        ],
      },
    ],
    relatedLinks: [
      { label: '边缘节点品牌详情页', href: '/airports/bianyuan-jiedian/' },
      { label: '边缘节点套餐与流量规则说明', href: '/articles/edgenova-plans-and-traffic-rules/' },
      { label: 'Clash Verge Rev 导入订阅教程', href: '/articles/clash-verge-rev-subscription-import/' },
    ],
    faqs: [
      {
        question: '边缘节点有英文名吗？',
        answer: '其官方线路检测页显示为 edgenova 线路检测，中文品牌名称统一称为「边缘节点」。',
      },
      {
        question: '注册边缘节点后如何开始使用？',
        answer: '在官网开通合适套餐后，进入「仪表盘」复制订阅链接，再打开 Clash Verge Rev 或 Shadowrocket 粘贴订阅并更新即可。',
      },
    ],
  },
  {
    slug: 'edgenova-plans-and-traffic-rules',
    title: '边缘节点套餐和流量规则说明：如何核对计费周期与有效流量',
    seoTitle: '边缘节点套餐与流量规则说明：计费周期与倍率核对 | 梯子优选',
    description: '指导用户在边缘节点官网控制台正确解读月付、季付、年付套餐结构，计算节点流量倍率与实际可用流量。',
    category: 'brand',
    categoryLabel: '品牌档案',
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-12',
    readingMinutes: 5,
    summary: '开通边缘节点服务前，读懂套餐计费周期、流量重置规则和节点倍率计算公式，能帮你选出最贴合预算的方案。',
    sections: [
      {
        heading: '一、区分不同付款周期的适用人群',
        paragraphs: [
          '在官网控制台查看套餐时，建议按「月付 → 季付 → 半年付 → 年付 → 一次性」的同口径顺序进行比较。初次使用边缘节点建议从月付起步，确认晚高峰延迟与常用服务连通性符合预期后，再评估更长周期的折扣方案。',
        ],
      },
      {
        heading: '二、如何计算边缘节点的实际可用流量',
        paragraphs: [
          '假设某档套餐标注每月 100GB 流量：如果你全程使用 1.0x 倍率节点，实际可用流量即为 100GB；如果部分特殊地区或高成本专线节点标注 2.0x 倍率，则使用该节点消耗 1GB 真实网络传输会扣除 2GB 套餐余额。',
        ],
      },
    ],
    relatedLinks: [
      { label: '边缘节点品牌详情页', href: '/airports/bianyuan-jiedian/' },
      { label: '套餐价格对比中心', href: '/plans/' },
      { label: '如何判断套餐实际可用流量', href: '/articles/how-to-calculate-effective-traffic/' },
    ],
    faqs: [
      {
        question: '为什么本页不直接列出固定价格数字？',
        answer: '梯子优选坚持仅展示经过官网实时核验的价格数据，避免用过时报价或第三方缓存信息误导用户。具体实时价格请以边缘节点官网控制台为准。',
      },
    ],
  },
  {
    slug: 'how-to-judge-line-quality',
    title: '如何判断一个梯子的线路质量？延迟、丢包率与晚高峰实测方法',
    seoTitle: '如何判断梯子线路质量？延迟、丢包率与晚高峰测试方法 | 梯子优选',
    description: '不要只看客户端里的 Ping 数值！教你从 TCP/URL-Test 延迟、丢包率、晚高峰抖动与节点解锁稳定性判断线路真实质量。',
    category: 'network',
    categoryLabel: '网络技术',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-12',
    readingMinutes: 7,
    summary: '很多用户习惯只看客户端测速数字挑选节点，但低 Ping 不等于不卡顿。本文系统讲解线路质量的核心观测指标。',
    sections: [
      {
        heading: '一、理解 URL-Test 延迟与 ICMP Ping 的区别',
        paragraphs: [
          '客户端内的延迟测试通常采用 URL-Test（通过节点真实请求一次轻量网页并返回首字节耗时），比单纯的 ICMP Ping 更贴近实际打开网页的体感速度。不过单次测试仍只代表瞬间状态。',
        ],
      },
      {
        heading: '二、晚高峰（20:00–23:30）才是试金石',
        paragraphs: [
          '白天和凌晨跨境出口带宽空闲，绝大多数普通直连或中转线路都能跑出不错的速度。真正拉开差距的是每晚 20:00 至 23:30 的用网高峰：优质中转或专线（如 IEPL/IPLC）能保持较低丢包率与稳定首包响应，而劣质线路会出现明显断流或高抖动。',
        ],
      },
    ],
    relatedLinks: [
      { label: '网络线路技术百科', href: '/knowledge/network/' },
      { label: 'IEPL 与 IPLC 有什么区别？', href: '/articles/iepl-vs-iplc-explained/' },
    ],
    faqs: [
      {
        question: '延迟多少毫秒算正常？',
        answer: '国内访问香港/台湾/日本/新加坡节点，URL-Test 通常在 60ms–180ms 之间属于良好范围；美西节点在 150ms–260ms 之间属正常物理光速区间。',
      },
    ],
  },
  {
    slug: 'iepl-vs-iplc-explained',
    title: 'IEPL 与 IPLC 有什么区别？专线机场线路技术解析',
    seoTitle: 'IEPL 与 IPLC 有什么区别？内网专线原理解析 | 梯子优选',
    description: '深入浅出对比 IEPL（国际以太网专线）与 IPLC（国际私用出租线路）的技术原理、延迟特性与成本差异。',
    category: 'network',
    categoryLabel: '网络技术',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-12',
    readingMinutes: 6,
    summary: '在机场介绍中经常看到“IEPL 专线”“IPLC 专线”字样，它们究竟代表什么网络架构，和普通公网中转有何不同？',
    sections: [
      {
        heading: '一、什么是 IPLC 与 IEPL？',
        paragraphs: [
          'IPLC（International Private Leased Circuit，国际私用出租线路）是传统点对点物理专线，不经过公网国际出口路由，延迟低且极少受晚高峰公网拥堵影响。',
          'IEPL（International Ethernet Private Line，国际以太网专线）则是在以太网二层架构上的专线传输方案，带宽调度更灵活、扩展性更强，目前在高端跨境网络服务中应用更为普遍。',
        ],
      },
      {
        heading: '二、专线架构为什么价格更高？',
        paragraphs: [
          '由于跨海与跨境运营商专线按 Mbps 计费且成本高昂，纯专线机场的套餐单价通常高于普通公网直连或单线中转机场，这也是部分专线节点会设置较高流量倍率的原因之一。',
        ],
      },
    ],
    relatedLinks: [
      { label: '网络线路技术百科', href: '/knowledge/network/' },
      { label: 'BGP 网络是什么？', href: '/articles/what-is-bgp-network/' },
    ],
    faqs: [
      {
        question: '普通用户一定要买 IEPL/IPLC 专线吗？',
        answer: '不一定。如果只是日常查阅资料、AI 问答，优质 BGP 公网中转已能提供良好体验；若对晚高峰零丢包、低抖动远程办公或实时语音有刚需，专线优势才最明显。',
      },
    ],
  },
  {
    slug: 'what-is-bgp-network',
    title: 'BGP 网络是什么？为什么中转节点常使用 BGP 多线入口',
    seoTitle: 'BGP 网络是什么？多线中转与路由优化原理 | 梯子优选',
    description: '解析 BGP（边界网关协议）在跨境代理入口服务器中的作用：如何解决电信、联通、移动三网跨网拥堵问题。',
    category: 'network',
    categoryLabel: '网络技术',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-12',
    readingMinutes: 5,
    summary: '在国内电信、联通、移动三网互联存在差异的背景下，BGP 多线入口是提升不同宽带用户接入稳定性的关键技术。',
    sections: [
      {
        heading: '一、BGP 协议的核心作用',
        paragraphs: [
          'BGP（Border Gateway Protocol）用于在不同自治系统（AS）之间交换路由信息。当机场在国内或亚太入口机房部署 BGP 多线接入时，机房会同时对接电信、联通、移动等多家运营商链路，自动为你的本地宽带选择最优回程与去程路径。',
        ],
      },
      {
        heading: '二、BGP 中转与单线直连的体验差距',
        paragraphs: [
          '单线海外直连服务器往往只对某一家国内运营商友好，换一家宽带就会出现严重丢包；而 BGP 多线中转通过国内优质入口先聚合三网流量，再转发至海外落地节点，显著提升了跨运营商访问的一致性。',
        ],
      },
    ],
    relatedLinks: [
      { label: '网络线路技术百科', href: '/knowledge/network/' },
      { label: '如何判断梯子线路质量', href: '/articles/how-to-judge-line-quality/' },
    ],
    faqs: [
      {
        question: '看到“BGP 入口”就一定代表快吗？',
        answer: 'BGP 解决的是入口多线互联和路由择优问题，最终体验仍取决于入口带宽是否充足以及后端跨境转发链路质量。',
      },
    ],
  },
];
