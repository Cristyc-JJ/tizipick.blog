import type { ArticleItem } from './types';

export const ARTICLES_PART_3: ArticleItem[] = [
  {
    slug: 'vless-trojan-shadowsocks-comparison',
    title: 'VLESS、Trojan 与 Shadowsocks 有什么区别？现代代理协议对比',
    seoTitle: 'VLESS、Trojan 与 Shadowsocks 区别对比 | 梯子优选',
    description: '从加密开销、TLS 伪装特征、抗审查能力与客户端兼容性四个维度对比 Shadowsocks、VMess、Trojan 与 VLESS（REALITY）。',
    category: 'protocol',
    categoryLabel: '协议百科',
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-12',
    readingMinutes: 7,
    summary: '随着网络检测技术演进，代理协议也从早期的 SSR/Shadowsocks 发展到 Trojan 与 VLESS-REALITY。了解它们的差异有助于选择更兼容的客户端。',
    sections: [
      {
        heading: '一、Shadowsocks：轻量但依赖传输层配合',
        paragraphs: [
          'Shadowsocks（SS）设计简洁、加密开销极低，在专线（IEPL/IPLC）中转环境下依然十分高效；但在公网直连环境下，传统特征更容易受到流量识别影响。',
        ],
      },
      {
        heading: '二、Trojan 与 VLESS：基于 TLS 的现代主流协议',
        paragraphs: [
          'Trojan 将代理流量伪装成标准的 HTTPS（TLS 443）网页访问；而 VLESS 去除了冗余加密开销，配合 XTLS Vision 或 REALITY 技术，无需自备域名证书即可模拟真实大厂站点 TLS 握手，成为目前公网直连与混合中转的主流方案。',
        ],
      },
    ],
    relatedLinks: [
      { label: '代理协议百科', href: '/knowledge/protocol/' },
      { label: 'Hysteria2 协议基础介绍', href: '/articles/hysteria2-protocol-introduction/' },
    ],
    faqs: [
      {
        question: '用户需要自己手动切换这些协议吗？',
        answer: '不需要。协议由机场服务器端决定并通过订阅自动下发，用户只需确保本地客户端（如 Mihomo / sing-box 内核）版本足够新即可自动兼容。',
      },
    ],
  },
  {
    slug: 'hysteria2-protocol-introduction',
    title: 'Hysteria2 协议基础介绍：基于 QUIC 的高丢包网络优化方案',
    seoTitle: 'Hysteria2 协议基础介绍与适用场景 | 梯子优选',
    description: '解析 Hysteria2 协议为何基于 UDP/QUIC 架构、它的拥塞控制特点，以及在跨洋高丢包网络中的优势与 QoS 限制注意事项。',
    category: 'protocol',
    categoryLabel: '协议百科',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-12',
    readingMinutes: 5,
    summary: 'Hysteria2 近年来在诸多机场节点列表中频繁出现。它并不是传统 TCP 协议的简单改良，而是基于 QUIC（UDP）的全新拥塞控制思路。',
    sections: [
      {
        heading: '一、为什么 Hysteria2 在高丢包环境下速度更快？',
        paragraphs: [
          '传统 TCP 协议一旦遇到跨境丢包就会大幅降低发送窗口，导致单线程测速暴跌；Hysteria2 基于 UDP 上的 QUIC 协议并采用定制拥塞控制算法（Brutal），能在高丢包、高延迟链路中维持较高的吞吐表现。',
        ],
      },
      {
        heading: '二、使用 Hysteria2 需要注意的运营商 UDP 限制',
        paragraphs: [
          '部分地区宽带或校园网/企业网会对长时间大流量的 UDP 端口进行限速（QoS）甚至阻断。因此优质机场通常会将 Hysteria2 作为补充高速节点，与 TCP/TLS 系节点搭配提供。',
        ],
      },
    ],
    relatedLinks: [
      { label: '代理协议百科', href: '/knowledge/protocol/' },
      { label: 'VLESS 与 Trojan 协议对比', href: '/articles/vless-trojan-shadowsocks-comparison/' },
    ],
    faqs: [
      {
        question: '为什么有些节点选了 Hysteria2 反而连不上？',
        answer: '如果你所在的企业网、校园网或某些地区运营商屏蔽了 UDP 流量，就会导致 Hysteria2 无法握手，此时切换回 Trojan 或 VLESS 节点即可。',
      },
    ],
  },
  {
    slug: 'airport-subscription-management',
    title: '机场订阅链接如何安全管理？防泄露、格式转换与定期更新习惯',
    seoTitle: '机场订阅链接管理与安全使用指南 | 梯子优选',
    description: '讲解机场订阅 URL 的安全保管原则、通用订阅与 Clash/sing-box 专用订阅格式差异，以及重置订阅令牌的正确时机。',
    category: 'network',
    categoryLabel: '订阅机制',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-12',
    readingMinutes: 5,
    summary: '订阅链接相当于你机场账号的“免密钥匙”。养成良好的订阅管理习惯，能避免流量莫名被盗用和节点失联。',
    sections: [
      {
        heading: '一、不要把订阅链接粘贴到不明在线转换网站',
        paragraphs: [
          '如果机场本身已经提供 Clash、Shadowrocket 或 sing-box 原生格式订阅，请优先直接使用官方生成的链接；尽量避免将包含个人 Token 的订阅地址提交给来历不明的第三方在线订阅转换接口，防止凭据被记录。',
        ],
      },
      {
        heading: '二、发现流量异常时第一时间重置订阅',
        paragraphs: [
          '若怀疑订阅链接曾被截屏分享或暴露在公共文档中，应立即登录机场官网控制台点击「重置订阅链接」，旧链接会立刻失效，随后在自己的客户端重新导入新链接即可。',
        ],
      },
    ],
    relatedLinks: [
      { label: '订阅与配置机制百科', href: '/knowledge/subscribe/' },
      { label: '订阅更新失败如何排查', href: '/troubleshooting/' },
    ],
    faqs: [
      {
        question: '多久更新一次订阅比较合适？',
        answer: '日常建议在客户端开启每 24 小时自动更新；遇到大面积节点超时或机场发布线路维护公告时，手动点击一次更新订阅。',
      },
    ],
  },
  {
    slug: 'node-connection-timeout-troubleshooting',
    title: '节点连接超时如何排查？从系统时间、本地网络到订阅状态的 5 步检查',
    seoTitle: '节点连接超时排查指南：5 步定位断连原因 | 梯子优选',
    description: '节点全部超时或单个节点无法连通时，按系统时钟校准、订阅更新、本地网络冲突、协议端口与客户端模式顺序快速排查。',
    category: 'troubleshooting',
    categoryLabel: '故障排查',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-12',
    readingMinutes: 6,
    summary: '遇到节点突然全部“Timeout”不要慌，90% 的连接超时问题都可以通过标准化的 5 步自查定位原因。',
    sections: [
      {
        heading: '一、核对设备系统时间（极易被忽略）',
        paragraphs: [
          'VMess、VLESS 与 TLS 类协议对客户端和服务器的时间差非常敏感（通常要求误差在 90 秒以内）。如果电脑或手机系统时间不准，会导致所有节点握手超时。请开启系统的「自动设置时间」。',
        ],
      },
      {
        heading: '二、更新订阅并排查本地多代理冲突',
        paragraphs: [
          '确认套餐未到期且流量未耗尽后，先点击一次「更新订阅」拉取最新服务器 IP；同时检查浏览器是否安装了 SwitchyOmega 等代理插件指向了错误端口，或电脑上是否同时运行了加速器/VPN 软件。',
        ],
      },
    ],
    relatedLinks: [
      { label: '故障排查中心', href: '/troubleshooting/' },
      { label: 'DNS 异常与代理配置问题', href: '/articles/dns-issues-and-proxy-config/' },
    ],
    faqs: [
      {
        question: '节点延迟测试全部显示超时，但其实能打开网页？',
        answer: '部分客户端测速 URL（如 gstatic）在特定网络下可能被干扰，可尝试在客户端设置中将测速地址改为其他轻量连通性检测地址后再测。',
      },
    ],
  },
  {
    slug: 'dns-issues-and-proxy-config',
    title: 'DNS 异常与代理配置问题：连上节点却打不开网页的常见原因',
    seoTitle: 'DNS 异常与连上梯子打不开网页解决方法 | 梯子优选',
    description: '解析 Fake-IP 与 Redir-Host 模式差异、本地 DNS 污染导致的“已连接但无网络”现象及快速修复步骤。',
    category: 'troubleshooting',
    categoryLabel: '故障排查',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-12',
    readingMinutes: 6,
    summary: '节点显示延迟正常、开关也已打开，但浏览器一直转圈或提示 DNS_PROBE_FINISHED_NXDOMAIN，多半是 DNS 解析链路配置异常。',
    sections: [
      {
        heading: '一、理解 Fake-IP 与系统 DNS 缓存冲突',
        paragraphs: [
          'Mihomo/Clash 内核通常默认使用 Fake-IP 模式加速响应并防止 DNS 泄露。当你刚关闭代理软件时，浏览器或操作系统可能仍缓存着 `198.18.x.x` 段的 Fake-IP 地址，导致直连打不开网页，此时重启浏览器或执行 `ipconfig /flushdns` 即可恢复。',
        ],
      },
      {
        heading: '二、关闭浏览器自带的“安全 DNS（DoH）”冲突',
        paragraphs: [
          '部分浏览器开启了内置 DoH（DNS over HTTPS）后，可能绕过客户端的分流 DNS 规则，导致境外域名解析失败。在排查阶段可尝试暂时关闭浏览器的安全 DNS，统一交由代理客户端接管解析。',
        ],
      },
    ],
    relatedLinks: [
      { label: '故障排查中心', href: '/troubleshooting/' },
      { label: '订阅与配置机制百科', href: '/knowledge/subscribe/' },
    ],
    faqs: [
      {
        question: '为什么微信、QQ 能用，但所有网页都打不开？',
        answer: '这是典型的系统代理或 DNS 解析故障：即时通讯软件常走直连 IP，而网页依赖系统代理端口与 DNS 解析。请重启客户端系统代理或刷新本地 DNS 缓存。',
      },
    ],
  },
  {
    slug: 'how-to-calculate-effective-traffic',
    title: '如何判断套餐的实际可用流量？综合倍率、重置周期与冗余预留',
    seoTitle: '如何计算机场套餐实际可用流量？ | 梯子优选',
    description: '教你建立“实际可用流量”评估模型：结合常用节点倍率、月度重置周期与大流量突发场景，避免买小不够用或买大浪费。',
    category: 'guides',
    categoryLabel: '选购指南',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-12',
    readingMinutes: 5,
    summary: '套餐页写着 100GB，不代表你能实打实下载 100GB 文件。学会按实际使用节点倍率反推套餐档位，才能选出真正高性价比的方案。',
    sections: [
      {
        heading: '一、用“目标节点倍率”折算真实额度',
        paragraphs: [
          '先观察你最依赖的地区节点（例如香港、新加坡或日本）在官网或订阅中的标注倍率。如果常用节点是 1.5x，那么 150GB 套餐的实际有效传输额度约为 100GB（150 ÷ 1.5）。',
        ],
      },
      {
        heading: '二、为系统更新与自动备份留出 20% 冗余',
        paragraphs: [
          '如果开启了全局 TUN 模式，Windows/macOS 后台同步或网盘客户端可能会在不经意间消耗代理流量。建议按预估月耗量上浮 20% 选择套餐档位。',
        ],
      },
    ],
    relatedLinks: [
      { label: '流量倍率是什么意思？', href: '/articles/traffic-multiplier-explained/' },
      { label: '高性价比梯子推荐', href: '/tizi/value/' },
    ],
    faqs: [
      {
        question: '每月的剩余流量会结转到下个月吗？',
        answer: '绝大多数周期订阅套餐（月付/年付）采用到点清零重置机制，剩余流量不结转；只有特定标注“不限时一次性流量包”才会持续累计保留。',
      },
    ],
  },
  {
    slug: 'pre-purchase-checklist-for-proxy',
    title: '购买网络服务前需要核对哪些事项？6 项实用核查清单',
    seoTitle: '购买梯子机场前必看：6 项实用核查清单 | 梯子优选',
    description: '总结付款前必须核对的 6 项核心条款：官方入口真实性、月付可用性、设备数上限、节点倍率、客户端兼容与售后工单机制。',
    category: 'guides',
    categoryLabel: '选购指南',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-12',
    readingMinutes: 5,
    summary: '在点击付款按钮前花两分钟对照这份 6 项清单，能有效过滤掉规则不透明或不符合自己设备环境的服务。',
    sections: [
      {
        heading: '付款前 6 项核对清单',
        paragraphs: [
          '无论选择边缘节点还是梯子优选数据库中的其他品牌，付款前都建议逐一确认以下六点：',
        ],
        bullets: [
          '1. 入口核验：是否通过官方线路检测或官网注册页进入，避免仿冒钓鱼页。',
          '2. 周期试错：是否支持月付起购，避免首次接入即被长期绑定。',
          '3. 流量倍率：常用地区节点的倍率是否标注清晰，有无隐藏高倍率。',
          '4. 设备限制：是否满足你手机、电脑同时在线的数量需求。',
          '5. 客户端兼容：是否输出标准 Clash / Shadowrocket / sing-box 订阅。',
          '6. 售后与退款：官网是否提供工单或客服渠道，虚拟订阅商品是否支持退款。',
        ],
      },
    ],
    relatedLinks: [
      { label: '12 家机场品牌数据库', href: '/airports/' },
      { label: '梯子选购指南专题', href: '/tizi/guide/' },
    ],
    faqs: [
      {
        question: '为什么多数机场不支持购买后无理由退款？',
        answer: '由于订阅链接一经生成即可获取全部节点地址与流量配额，多数服务商会在服务条款中注明虚拟订阅商品开通后不支持无理由退款，因此月付试错尤为重要。',
      },
    ],
  },
  {
    slug: 'long-term-tizi-guide',
    title: '长期使用梯子怎么选？稳定运维、备用方案与风险分散策略',
    seoTitle: '长期使用梯子怎么选？稳定性与备用策略 | 梯子优选',
    description: '面向跨境办公、学术研究与重度 AI 工具用户的长期选型策略：如何评估服务韧性、准备一次性备用流量包及保持客户端更新。',
    category: 'guides',
    categoryLabel: '长期选型',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-12',
    readingMinutes: 6,
    summary: '对于依赖稳定跨境网络开展日常工作与研究的用户而言，“单一线路不出问题”固然理想，但建立双保险与风险控制习惯更为可靠。',
    sections: [
      {
        heading: '一、主力套餐 + 备用一次性流量包的组合思路',
        paragraphs: [
          '任何网络服务都可能遇到上游机房维护或海底光缆波动。对网络连续性要求极高的用户，可以主力使用一家体验稳定的月付/季付品牌（如通过官方入口核验后的边缘节点），同时在客户端中配置一个不限时一次性流量包作为应急备用。',
        ],
      },
      {
        heading: '二、保持客户端内核与规则集更新',
        paragraphs: [
          '长期稳定不仅取决于服务端，也取决于本地客户端。定期将 Clash Verge Rev、Shadowrocket 或 sing-box 升级到稳定版本，确保新协议与新分流规则正常生效。',
        ],
      },
    ],
    relatedLinks: [
      { label: '2026–2027 梯子推荐完整指南', href: '/articles/2026-2027-tizi-buying-guide/' },
      { label: '边缘节点品牌档案', href: '/airports/bianyuan-jiedian/' },
      { label: '稳定梯子推荐专题', href: '/tizi/stable/' },
    ],
    faqs: [
      {
        question: '长期使用一定要买最贵的套餐吗？',
        answer: '不需要。选择与自己真实月流量匹配、支持主流协议且官方入口与客服维护及时的中坚档位即可，把冗余预算留给备用方案更科学。',
      },
    ],
  },
];
