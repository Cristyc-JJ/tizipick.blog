import type { BrandProfile, BrandDetailSection, BrandFaq } from '../brand-config';

function buildSections(cfg: {
  name: string;
  domain: string;
  gateway: string;
  line: string;
  lineDetail: string;
  plansText: string;
  trafficRule: string;
  regionsText: string;
  protocolsText: string;
  deviceText: string;
  scenariosText: string;
  choiceText: string;
  limitsText: string;
  checklistText: string;
  sourceNote: string;
}): BrandDetailSection[] {
  return [
    {
      title: '1. 品牌介绍与来源背景',
      paragraphs: [
        `${cfg.name}是梯子优选收录的 12 家机场品牌之一，定位为常规收录品牌档案。其官方注册与线路调度通过独立域名 ${cfg.domain} 提供服务，2026-12-12 实测返回 HTTP 200 正常响应（网关标题：${cfg.gateway}）。`,
        `梯子优选在整理${cfg.name}档案时，严格将「官网入口实测状态」与「公开参考套餐及线路资料」分栏标注，既确保用户能通过真实可用的官方入口进入控制台，又避免引用无依据的虚构测速或夸张宣传词。`,
      ],
    },
    {
      title: '2. 品牌服务定位',
      paragraphs: [cfg.lineDetail],
    },
    {
      title: '3. 线路架构解析',
      paragraphs: [
        `${cfg.name}公开资料标注采用${cfg.line}架构。与普通单线海外直连相比，中转与专线架构在跨网互联（电信、联通、移动三网接入）及晚高峰时段更具链路韧性。`,
        '需要提醒的是，实际网络延迟与丢包率仍会受用户本地宽带出口质量、路由器环境及目标落地机房实时负载影响，建议首次购买时以月付周期验证本地实测表现。',
      ],
    },
    {
      title: '4. 套餐价格与周期结构',
      paragraphs: [cfg.plansText, '以上套餐参考价格来自公开资料整理，实际结算请以登录后官网控制台「购买订阅」页面实时展示为准。'],
    },
    {
      title: '5. 流量规则与倍率机制',
      paragraphs: [cfg.trafficRule],
    },
    {
      title: '6. 节点地区与覆盖范围',
      paragraphs: [cfg.regionsText],
    },
    {
      title: '7. 代理协议与传输特征',
      paragraphs: [cfg.protocolsText],
    },
    {
      title: '8. 客户端兼容矩阵',
      paragraphs: [
        `${cfg.name}支持标准通用订阅输出格式，在 Clash Verge Rev、Mihomo、Shadowrocket（小火箭）、v2rayN、FlClash 与 sing-box 上均属于「订阅格式兼容」。若官方后续提供特定专属客户端说明，请以官网文档为准。`,
      ],
    },
    {
      title: '9. 多平台设备支持说明',
      paragraphs: [cfg.deviceText],
    },
    {
      title: '10. 典型使用场景建议',
      paragraphs: [cfg.scenariosText],
    },
    {
      title: '11. 套餐选择决策说明',
      paragraphs: [cfg.choiceText],
    },
    {
      title: '12. 服务限制与客观局限',
      paragraphs: [cfg.limitsText],
    },
    {
      title: '13. 购买前核对事项',
      paragraphs: [cfg.checklistText],
    },
    {
      title: '14. 常见问题（FAQ）',
      paragraphs: [`以下汇总了使用与购买${cfg.name}前最常遇到的 8 个核心问题，方便快速自查。`],
    },
    {
      title: '15. 品牌资料来源及更新日期',
      paragraphs: [cfg.sourceNote],
    },
  ];
}

function makeFaqs(name: string, extra: BrandFaq[]): BrandFaq[] {
  return [
    ...extra,
    {
      question: `${name}的官网注册入口和订阅链接是一回事吗？`,
      answer: `不是。本页提供的官网入口（HTTP 200 实测可用）用于打开${name}线路检测与账号注册控制台；订阅链接则是在注册并购买套餐后，从控制台内部复制并粘贴到 Clash Verge Rev 或 Shadowrocket 中的配置地址。`,
    },
    {
      question: `使用${name}时建议开启客户端的「规则」模式还是「全局」模式？`,
      answer: '日常使用强烈建议保持「规则（Rule）」模式，这样国内网站和常用本地 App 会直接连接，既不浪费套餐流量，也不会拖慢国内访问速度。',
    },
    {
      question: `购买${name}后发现节点全部超时怎么排查？`,
      answer: '请先检查电脑或手机系统时间是否准确（与标准时间误差需小于 90 秒），再确认套餐未过期并点击客户端「更新订阅」拉取最新服务器地址。',
    },
    {
      question: `${name}支持退款吗？`,
      answer: '绝大多数机场的虚拟订阅服务在生成订阅并交付节点后不支持无理由退款，因此首次接入建议先以最小周期（如月付）验证当地网络表现。',
    },
  ];
}

export const BRANDS_GROUP_A: BrandProfile[] = [
  {
    order: 2,
    slug: 'jilianyun',
    name: '极连云',
    isFeatured: false,
    logo: '/images/brands/jilianyun.webp',
    cardSummary:
      '极连云采用多站 BGP 中转结合全 IPLC 专线架构（最高 2.5Gbps），覆盖 150+ 节点，全节点 1.0x 流量倍率且不限同时在线设备数。套餐涵盖 100GB–1TB 四档月/年付、¥96 限时年付体验包与 ¥399（600GB）不限时一次性包。',
    detailSummary:
      '极连云定位于覆盖多流量梯度与多计费周期的专线机场服务，底层结合国内多站 BGP 中转与全 IPLC 专线架构（最高 2.5Gbps 带宽设计），公开资料标注覆盖 150+ 节点。其显著特点在于全节点维持 1.0x 流量倍率且不限制同时在线设备数量，用户无需担心多台设备共用或高倍率节点提前耗尽流量的问题。在套餐结构上，极连云提供从基础 100GB/月（¥18 起）、进阶 200GB/月（¥32）、旗舰 500GB/月（¥61）到尊享 1TB/月（¥122）的四档月/年付选择，同时保留了 ¥96/年的体验年付（60GB/月）和 ¥399 的 600GB 不限时一次性流量包，兼顾轻量用户、重度流媒体用户以及低频备用场景。',
    positioning: '多站 BGP + 全 IPLC 专线 · 1.0x 倍率 · 多周期覆盖',
    officialUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    officialDomain: 'vipmjj01.jlyvipaff.com',
    gatewayTitle: '线路检测',
    supportEntry: '登录极连云官网控制台后通过站内工单提交咨询',
    plans: [
      { name: '极连云·基础套餐', monthlyPrice: 18, annualPrice: 172.8, monthlyTraffic: '100GB / 月', validity: '30 天 / 365 天', multiplier: '1.0x' },
      { name: '极连云·进阶套餐', monthlyPrice: 32, annualPrice: 307.2, monthlyTraffic: '200GB / 月', validity: '30 天 / 365 天', multiplier: '1.0x' },
      { name: '极连云·旗舰套餐', monthlyPrice: 61, annualPrice: 585.6, monthlyTraffic: '500GB / 月', validity: '30 天 / 365 天', multiplier: '1.0x' },
      { name: '极连云·尊享套餐', monthlyPrice: 122, annualPrice: 1171.2, monthlyTraffic: '1TB / 月', validity: '30 天 / 365 天', multiplier: '1.0x' },
      { name: '限时年付体验包', annualPrice: 96, monthlyTraffic: '60GB / 月', validity: '365 天（按月重置）', multiplier: '1.0x' },
      { name: '不限时流量包 600G', oneTimePrice: 399, oneTimeTraffic: '600GB（一次性）', validity: '用完为止', multiplier: '1.0x' },
    ],
    trafficValidity: '周期套餐按月重置；600GB 不限时包用完为止',
    expiryRule: '周期套餐到期未续费则暂停节点访问，续费后恢复',
    trafficResetRule: '月付/年付按周期自动重置月度流量，不结转至下月',
    upgradeRule: '支持在官网后台变更套餐档位，具体折算以控制台提示为准',
    refundPolicy: '虚拟订阅商品开通后一般不支持退款，建议先以 ¥18 月付基础档实测',
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '150+ 节点'],
    nodeCoverageNote: '公开资料标注覆盖 150+ 节点，主力分布在香港、台湾、日本、新加坡与美国等常用区域。',
    lineArchitecture: '多站 BGP 中转 + 全 IPLC 专线（最高 2.5Gbps）',
    lineTags: ['IPLC 专线', '多站 BGP', '1.0x 倍率', '不限设备数'],
    protocols: ['Shadowsocks', 'Trojan', 'V2Ray'],
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash', 'sing-box'],
    clientSupportMatrix: [
      { client: 'Clash Verge Rev', status: '订阅格式兼容', note: '支持标准 Clash/Mihomo 订阅导入' },
      { client: 'Mihomo', status: '订阅格式兼容', note: '兼容 YAML 规则与分流配置' },
      { client: 'Shadowrocket', status: '订阅格式兼容', note: 'iOS 端支持 Subscribe 订阅导入' },
      { client: 'v2rayN', status: '订阅格式兼容', note: 'Windows 端支持通用订阅链接' },
      { client: 'FlClash', status: '订阅格式兼容', note: '跨平台 URL 导入即用' },
      { client: 'sing-box', status: '订阅格式兼容', note: '支持兼容格式或规则集配置' },
    ],
    windowsSupport: '订阅格式兼容（Clash Verge Rev / v2rayN / FlClash）',
    macosSupport: '订阅格式兼容（Clash Verge Rev / Mihomo / FlClash）',
    iosSupport: '订阅格式兼容（Shadowrocket）',
    androidSupport: '订阅格式兼容（FlClash / Mihomo 系客户端）',
    deviceLimit: '不限同时在线设备数',
    aiCompatibility: '支持主流 AI 工具访问（建议优先选用日本、新加坡或美国落地节点）',
    streamingCompatibility: '支持主流高清流媒体解锁',
    afterSalesNote: '通过官网控制台工单系统获取售后与线路维护通知。',
    features: [
      '全 IPLC 专线搭配多站 BGP 中转，150+ 全球节点覆盖',
      '全节点 1.0x 倍率且不限同时在线设备数，晚高峰不限速',
      '提供 100GB–1TB 四档月/年付及 ¥96 年付体验包、¥399（600GB）一次性包',
    ],
    pros: ['官方入口可正常访问（HTTP 200）', '流量档位梯度完整，从 100GB 到 1TB 及 600G 一次性包均有覆盖', '1.0x 倍率透明计费且不限设备数'],
    cons: ['实时促销活动与控制台公告需登录后于官网面板核对', '部分冷门国家节点覆盖相对有限'],
    scenarios: ['日常网络使用', '流媒体使用', '多设备网络连接'],
    detailedSections: buildSections({
      name: '极连云',
      domain: 'vipmjj01.jlyvipaff.com',
      gateway: '线路检测',
      line: '多站 BGP 中转 + 全 IPLC 专线（最高 2.5Gbps）',
      lineDetail:
        '极连云定位于多周期、宽流量梯度的专线型机场服务。无论是每月仅需 60GB–100GB 的日常检索用户，还是每月消耗 500GB–1TB 的重度流媒体与文件同步用户，亦或是需要 600GB 大容量一次性备用包的用户，都能在其套餐体系中找到对应档位。',
      plansText:
        '公开参考资料显示，极连云月付包含基础套餐 ¥18（100GB/月）、进阶套餐 ¥32（200GB/月）、旗舰套餐 ¥61（500GB/月）与尊享套餐 ¥122（1TB/月），对应年付分别为 ¥172.8、¥307.2、¥585.6 与 ¥1171.2；另有 ¥96/年限时体验包（60GB/月）与 ¥399 不限时 600GB 一次性包。',
      trafficRule:
        '极连云全节点公开标注为 1.0x 流量倍率，下载 1GB 即扣除 1GB 套餐余额，晚高峰不刻意限速。周期套餐流量按月重置不累计，而 600GB 不限时一次性流量包无时间限制，用完为止。',
      regionsText:
        '公开资料标注覆盖 150+ 全球节点，重点分布在香港、台湾、日本、新加坡与美国等亚太及北美主流地区，适合日常网页浏览、开发文档查阅及高清视频观看。',
      protocolsText:
        '采用 Shadowsocks、Trojan 与 V2Ray 等成熟代理协议组合，在桌面端与移动端主流内核上均具备良好的握手稳定性与低加密开销。',
      deviceText:
        '支持 Windows、macOS、iOS 与 Android 全平台标准第三方客户端，公开资料标注不限制同时在线设备数量，适合家庭或个人多设备同时在线使用。',
      scenariosText:
        '适合日常跨境检索、高清流媒体观看、多设备家庭共享以及需要大容量一次性流量包作为长期备用线路的用户。使用 ChatGPT 等 AI 工具时建议切换至日本、新加坡或美国节点。',
      choiceText:
        '初次接触极连云建议先购买 ¥18/月的基础套餐（100GB）实测本地晚高峰表现；若体验稳定且月消耗较低，可评估 ¥96 限时年付体验包；若追求超长周期不按月清零，可核对官网 ¥399（600GB）一次性包是否仍在架。',
      limitsText:
        '禁止将个人订阅链接分享至公共网络或多人拼车滥用；实时折扣与套餐上下架状态以官网控制台内显示为准，虚拟订阅商品开通后一般不支持退款。',
      checklistText:
        '付款前请确认：1. 通过本页核验的官方入口进入控制台；2. 核对目标套餐是按月重置还是 600GB 一次性包；3. 确认常用节点倍率仍为 1.0x；4. 准备好 Clash Verge Rev 或 Shadowrocket 客户端。',
      sourceNote:
        '官方入口核验来源：vipmjj01.jlyvipaff.com（2026-12-12 实测 HTTP 200）；套餐与线路参数参考公开行业资料整理，实际请以官网控制台实时页面为准。',
    }),
    faqs: makeFaqs('极连云', [
      {
        question: '极连云的基础套餐和限时年付体验包有什么区别？',
        answer: '基础套餐为 ¥18/月起（100GB/月），适合月付试错与常规用量；限时年付体验包为 ¥96/年（60GB/月），适合已验证稳定后的轻量长期用户。',
      },
      {
        question: '极连云的 600G 不限时流量包适合什么人？',
        answer: '适合每月使用频率不固定、不希望月度流量到期清零的用户，或作为主力机场之外的大容量长期备用线路。',
      },
      {
        question: '极连云限制同时在线设备数吗？',
        answer: '公开资料标注极连云不限同时在线设备数，可同时在电脑、手机和平板上配置同一订阅。',
      },
      {
        question: '极连云的流量倍率是多少？',
        answer: '公开资料标注全节点为 1.0x 流量倍率，不设高倍率陷阱，实际扣除量与真实消耗一致。',
      },
    ]),
    verificationSource: '官网线路检测入口实测（2026-12-12）+ 公开品牌资料整合',
    lastVerifiedAt: '2026-12-12',
  },
  {
    order: 3,
    slug: 'guangnianti',
    name: '光年梯',
    isFeatured: false,
    logo: '/images/brands/guangnianti.webp',
    cardSummary:
      '光年梯采用全程 IPLC 物理专线（最高 2.5Gbps），原生支持 VLESS、Trojan 与 Hysteria2 现代协议，覆盖 120+ 节点，全节点 1.0x 倍率且不限设备数。提供 ¥18/月（110GB）至 900GB 多档月/年付及 ¥89 年付限时套餐。',
    detailSummary:
      '光年梯是一家在传输协议上较为前沿的 IPLC 专线机场服务，除常规 Trojan 与 VLESS 协议外，还提供了基于 QUIC（UDP）的 Hysteria2 协议支持，在跨洋高丢包或高延迟网络环境下能保持更稳定的吞吐效率。全站采用全程 IPLC 物理专线（最高 2.5Gbps），覆盖 120+ 节点，所有节点均标注 1.0x 流量倍率且不限制同时在线设备数。套餐方面覆盖入门版（¥18/月 110GB）、晋级版（¥34/月 220GB）、专业版（¥68/月 450GB）及至尊版（¥130/月 900GB），并提供 ¥89/年限时套餐（50GB/月），兼顾现代协议体验与多档流量弹性。',
    positioning: '全程 IPLC 专线 · Hysteria2 + VLESS · 1.0x 倍率',
    officialUrl: 'https://Rumors.gntaff.com/#/?code=5bgItxnH',
    officialDomain: 'Rumors.gntaff.com',
    gatewayTitle: '线路检测',
    supportEntry: '登录光年梯官网控制台后通过工单系统联系客服',
    plans: [
      { name: '光年梯 入门版', monthlyPrice: 18, annualPrice: 172.8, monthlyTraffic: '110GB / 月', validity: '30 天 / 365 天', multiplier: '1.0x' },
      { name: '光年梯 晋级版', monthlyPrice: 34, annualPrice: 326.4, monthlyTraffic: '220GB / 月', validity: '30 天 / 365 天', multiplier: '1.0x' },
      { name: '光年梯 专业版', monthlyPrice: 68, annualPrice: 652.8, monthlyTraffic: '450GB / 月', validity: '30 天 / 365 天', multiplier: '1.0x' },
      { name: '光年梯 至尊版', monthlyPrice: 130, annualPrice: 1248, monthlyTraffic: '900GB / 月', validity: '30 天 / 365 天', multiplier: '1.0x' },
      { name: '年付限时套餐', annualPrice: 89, monthlyTraffic: '50GB / 月', validity: '365 天（按月重置）', multiplier: '1.0x' },
    ],
    trafficValidity: '周期套餐按月重置流量，到期未续费停止服务',
    expiryRule: '套餐到期后节点暂停连通，需在控制台续费恢复',
    trafficResetRule: '按月度周期自动重置当月流量额度',
    upgradeRule: '支持在控制台内升级更高流量档位',
    refundPolicy: '虚拟订阅商品开通后通常不支持无理由退款，建议先以 ¥18 入门版月付实测',
    regions: ['香港', '日本', '新加坡', '美国', '120+ 节点'],
    nodeCoverageNote: '公开资料标注覆盖 120+ 节点，覆盖港、日、新、美等常用核心地区。',
    lineArchitecture: '全程 IPLC 物理专线（最高 2.5Gbps）',
    lineTags: ['IPLC 专线', 'Hysteria2', 'VLESS', '1.0x 倍率'],
    protocols: ['VLESS', 'Trojan', 'Hysteria2'],
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash', 'sing-box'],
    clientSupportMatrix: [
      { client: 'Clash Verge Rev', status: '订阅格式兼容', note: '内置 Mihomo 内核原生支持 VLESS 与 Hysteria2' },
      { client: 'Mihomo', status: '订阅格式兼容', note: '完整兼容光年梯现代协议栈' },
      { client: 'Shadowrocket', status: '订阅格式兼容', note: '需更新至较新版本以完整支持 Hysteria2' },
      { client: 'v2rayN', status: '订阅格式兼容', note: '搭配 Xray-core 或 sing-box/Mihomo 内核使用' },
      { client: 'FlClash', status: '订阅格式兼容', note: '基于 Mihomo 内核可直接导入' },
      { client: 'sing-box', status: '订阅格式兼容', note: '原生支持 VLESS 与 Hysteria2' },
    ],
    windowsSupport: '订阅格式兼容（Clash Verge Rev / v2rayN / FlClash）',
    macosSupport: '订阅格式兼容（Clash Verge Rev / Mihomo / FlClash）',
    iosSupport: '订阅格式兼容（最新版 Shadowrocket / sing-box）',
    androidSupport: '订阅格式兼容（FlClash / Mihomo 系客户端）',
    deviceLimit: '不限同时在线设备数',
    aiCompatibility: '支持 ChatGPT / Gemini 等主流 AI 工具',
    streamingCompatibility: '支持主流 4K 流媒体平台',
    afterSalesNote: '通过官网控制台工单系统获取技术支持与节点更新通知。',
    features: [
      '支持 VLESS、Trojan 与 Hysteria2 现代协议，抗干扰与高丢包适应能力强',
      '全程 IPLC 物理专线，120+ 节点全线 1.0x 倍率且晚高峰不限速',
      '提供 ¥18/月起（110GB）至 900GB 多档方案及 ¥89/年限时套餐',
    ],
    pros: ['官方入口连通正常（HTTP 200）', '现代协议栈支持全面（含 Hysteria2）', '1.0x 倍率且不限设备数'],
    cons: ['使用 Hysteria2 节点时需注意部分企业或校园网对 UDP 流量的限速策略', '旧版 Clash 原版内核无法兼容部分新协议，需升级客户端'],
    scenarios: ['日常网络使用', 'AI 工具使用', 'Windows 网络配置', 'iPhone 订阅配置'],
    detailedSections: buildSections({
      name: '光年梯',
      domain: 'Rumors.gntaff.com',
      gateway: '线路检测',
      line: '全程 IPLC 物理专线（最高 2.5Gbps）',
      lineDetail:
        '光年梯侧重于将全程 IPLC 物理专线与 VLESS、Hysteria2 等现代代理协议结合，适合希望使用最新 Mihomo / sing-box 客户端内核、且对跨洋高丢包环境吞吐表现有要求的用户。',
      plansText:
        '公开参考资料显示，光年梯月付分为入门版 ¥18（110GB/月）、晋级版 ¥34（220GB/月）、专业版 ¥68（450GB/月）、至尊版 ¥130（900GB/月），对应年付为 ¥172.8 至 ¥1248；另提供 ¥89/年的限时套餐（50GB/月）。',
      trafficRule:
        '全节点公开标注为 1.0x 流量倍率，晚高峰不设限速策略。周期套餐流量按月清零重置，不结转。',
      regionsText:
        '公开资料标注覆盖 120+ 节点，以香港、日本、新加坡与美国等高需求区域为主，满足日常跨境办公、AI 工具及流媒体需求。',
      protocolsText:
        '支持 VLESS、Trojan 与 Hysteria2 三大现代协议。其中 Hysteria2 基于 QUIC (UDP) 拥塞控制，在跨洋链路偶发丢包时表现优异；若所在网络屏蔽 UDP，可随时切换至 Trojan 或 VLESS 节点。',
      deviceText:
        '全平台兼容 Clash Verge Rev、Mihomo、FlClash、sing-box 与最新版 Shadowrocket，公开资料标注不限制同时在线设备数。',
      scenariosText:
        '适合日常跨境科研、AI 工具交互、Windows/macOS 开发环境配置及 iPhone 移动使用。',
      choiceText:
        '首次使用建议先选购 ¥18/月入门版（110GB），确认本地宽带对 Hysteria2/VLESS 的兼容性与晚高峰稳定性后，再按需评估年付方案。',
      limitsText:
        '部分校园网或公司内网可能对 UDP 大流量进行 QoS 限速，此时建议改用 Trojan 节点；旧版已停更的 Clash 客户端需更换为 Clash Verge Rev 或 FlClash。',
      checklistText:
        '购买前请确认：1. 本地客户端已升级至支持 Mihomo 或 sing-box 的版本；2. 通过本页核验入口进入官网注册；3. 核对实时套餐价格与流量重置周期。',
      sourceNote:
        '官方入口核验来源：Rumors.gntaff.com（2026-12-12 实测 HTTP 200）；套餐与协议参数参考公开行业资料整理，实际以官网控制台为准。',
    }),
    faqs: makeFaqs('光年梯', [
      {
        question: '光年梯为什么建议使用 Clash Verge Rev 或 sing-box？',
        answer: '因为光年梯提供 VLESS 与 Hysteria2 等现代协议节点，旧版原版 Clash 内核不支持这些协议，必须使用基于 Mihomo 或 sing-box 的新版客户端。',
      },
      {
        question: 'Hysteria2 节点连不上或速度慢怎么办？',
        answer: '部分企业网或校园网会限制 UDP 端口，遇到这种情况只需在客户端节点列表中切换回 Trojan 或 VLESS 节点即可正常使用。',
      },
      {
        question: '光年梯的流量倍率是多少？',
        answer: '公开资料标注光年梯全节点为 1.0x 流量倍率，不限同时在线设备数。',
      },
      {
        question: '年付限时套餐 ¥89 适合什么用户？',
        answer: '每月提供 50GB 流量，适合仅在日常查阅资料、使用 ChatGPT/Gemini 等轻量场景且已验证本地线路稳定的用户。',
      },
    ]),
    verificationSource: '官网线路检测入口实测（2026-12-12）+ 公开品牌资料整合',
    lastVerifiedAt: '2026-12-12',
  },
  {
    order: 4,
    slug: 'sujie',
    name: '速界',
    isFeatured: false,
    logo: '/images/brands/sujie.webp',
    cardSummary:
      '速界采用 IEPL 企业级专线架构，覆盖 160+ 节点，提供月付、季付、半年付、年付完整四个周期（150GB 至 1200GB/月），并针对跨服低延迟与多端不限设备场景优化，适合中重度及团队级多终端用户。',
    detailSummary:
      '速界（SpeedWorld）采用 IEPL 企业级专线架构，公开参考资料标注覆盖 160+ 全球节点。其最大差异化特征在于计费周期极其完整——极速版（150GB/月）、超速版（300GB/月）、光速版（600GB/月）均同时提供月付、季付、半年付与年付四种周期，跃迁版更提供高达 1200GB/月的大流量配额，同时不限制同时在线设备数量。在应用场景上，速界除了满足常规跨境办公与流媒体外，还针对跨服游戏与低丢包实时交互场景做了路由优化。',
    positioning: 'IEPL 企业级专线 · 全周期覆盖 · 大流量多档',
    officialUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    officialDomain: 'wudaogang.speedworldaff.com',
    gatewayTitle: '速界 线路检测',
    supportEntry: '登录速界官网控制台后通过工单系统联系客服',
    plans: [
      { name: '极速版', monthlyPrice: 25, quarterlyPrice: 71, halfYearlyPrice: 135, annualPrice: 255, monthlyTraffic: '150GB / 月', validity: '按周期自动重置' },
      { name: '超速版', monthlyPrice: 50, quarterlyPrice: 142, halfYearlyPrice: 270, annualPrice: 510, monthlyTraffic: '300GB / 月', validity: '按周期自动重置' },
      { name: '光速版', monthlyPrice: 100, quarterlyPrice: 285, halfYearlyPrice: 540, annualPrice: 1020, monthlyTraffic: '600GB / 月', validity: '按周期自动重置' },
      { name: '跃迁版', monthlyPrice: 200, quarterlyPrice: 570, annualPrice: 2040, monthlyTraffic: '1200GB / 月', validity: '按周期自动重置' },
    ],
    trafficValidity: '周期套餐按月度重置流量，未用完部分不结转',
    expiryRule: '到期未续费后订阅停止生效',
    trafficResetRule: '每月固定日期自动重置当月额度',
    upgradeRule: '支持在官网控制台升级套餐档位',
    refundPolicy: '虚拟订阅商品开通后通常不支持退款，建议先选择极速版月付（¥25）试错',
    regions: ['香港', '日本', '新加坡', '美国', '160+ 节点'],
    nodeCoverageNote: '公开资料标注覆盖 160+ 全球节点，重点优化亚太与跨服低延迟路由。',
    lineArchitecture: 'IEPL 企业级专线',
    lineTags: ['IEPL 专线', '全周期支持', '大流量档位', '不限设备数'],
    protocols: ['Shadowsocks', 'Trojan', 'VLESS'],
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash', 'sing-box'],
    clientSupportMatrix: [
      { client: 'Clash Verge Rev', status: '订阅格式兼容', note: '支持桌面端标准订阅导入' },
      { client: 'Mihomo', status: '订阅格式兼容', note: '兼容规则集与自动测速组' },
      { client: 'Shadowrocket', status: '订阅格式兼容', note: 'iOS 端添加订阅即可使用' },
      { client: 'v2rayN', status: '订阅格式兼容', note: 'Windows 端支持通用订阅导入' },
      { client: 'FlClash', status: '订阅格式兼容', note: '跨平台支持良好' },
      { client: 'sing-box', status: '订阅格式兼容', note: '支持标准订阅配置导入' },
    ],
    windowsSupport: '订阅格式兼容（Clash Verge Rev / v2rayN / FlClash）',
    macosSupport: '订阅格式兼容（Clash Verge Rev / Mihomo / FlClash）',
    iosSupport: '订阅格式兼容（Shadowrocket）',
    androidSupport: '订阅格式兼容（FlClash / Mihomo 系客户端）',
    deviceLimit: '不限同时在线设备数（覆盖 Win / Mac / 移动端 / 主机）',
    aiCompatibility: '支持主流 AI 工具访问',
    streamingCompatibility: '支持主流高清流媒体解锁',
    afterSalesNote: '通过官网控制台工单系统获取支持。',
    features: [
      'IEPL 企业级专线架构，公开参考资料标注 160+ 全球节点',
      '提供月付、季付、半年付、年付全周期完整梯度（150GB–1200GB/月）',
      '不限同时在线设备数，兼顾桌面、移动端与跨服低延迟需求',
    ],
    pros: ['官方注册入口直达且响应正常（HTTP 200）', '大流量档位与季付/半年付周期选择极其丰富', '不限设备数'],
    cons: ['各节点具体流量倍率需在官网控制台或订阅列表内确认', '月付起步流量 150GB（¥25/月），极轻量用户可能存在流量冗余'],
    scenarios: ['日常网络使用', '远程办公', '流媒体使用', '多设备网络连接'],
    detailedSections: buildSections({
      name: '速界',
      domain: 'wudaogang.speedworldaff.com',
      gateway: '速界 线路检测',
      line: 'IEPL 企业级专线',
      lineDetail:
        '速界主打 IEPL 企业级专线与大流量全周期梯队，尤其适合每月流量消耗在 150GB 以上、或希望通过季付/半年付平衡成本与灵活性的多设备用户。',
      plansText:
        '公开参考资料显示，速界提供极速版（月付 ¥25 / 季付 ¥71 / 半年付 ¥135 / 年付 ¥255，150GB/月）、超速版（月付 ¥50 / 季付 ¥142 / 半年付 ¥270 / 年付 ¥510，300GB/月）、光速版（月付 ¥100 / 季付 ¥285 / 半年付 ¥540 / 年付 ¥1020，600GB/月）以及跃迁版（1200GB/月）。',
      trafficRule:
        '速界各节点具体流量倍率需登录后在官网控制台或订阅分组名称中核对；周期流量按月重置，不结转。',
      regionsText:
        '公开资料标注覆盖 160+ 全球节点，包含香港、日本、新加坡与美国等常用低延迟地区。',
      protocolsText:
        '支持 Shadowsocks、Trojan 与 VLESS 等主流协议，兼容绝大多数桌面与移动开源客户端。',
      deviceText:
        '不限同时在线设备数，支持 Windows、macOS、iOS、Android 及路由器/主机代理场景。',
      scenariosText:
        '适合远程办公、4K 高清流媒体、大文件云端同步以及多设备家庭共用场景。',
      choiceText:
        '初次使用建议先选 ¥25/月的极速版月付测试本地网络表现；确认满意后可根据自身资金周期偏好选择季付或半年付，无需一步锁定年付。',
      limitsText:
        '具体节点倍率与一次性流量包支持情况需登录后在官网核实；请勿在公共渠道泄露订阅链接。',
      checklistText:
        '下单前请核对：1. 官网面板中的节点倍率标注；2. 所需周期（月/季/半年/年）的总价；3. 虚拟商品退款条款。',
      sourceNote:
        '官方入口核验来源：wudaogang.speedworldaff.com（2026-12-12 实测 HTTP 200，标题 速界 线路检测）；套餐参数参考公开行业资料整理，实际以官网控制台为准。',
    }),
    faqs: makeFaqs('速界', [
      {
        question: '速界支持季付和半年付吗？',
        answer: '是的。速界的极速版、超速版与光速版均提供月付、季付、半年付与年付四种周期，用户可在月付测试后再灵活选择季度或半年周期。',
      },
      {
        question: '速界的极速版每月有多少流量？',
        answer: '公开资料标注极速版提供 150GB/月流量，更高档位依次为 300GB、600GB 与 1200GB/月。',
      },
      {
        question: '速界限制同时在线设备数吗？',
        answer: '公开资料标注速界不限同时在线设备数量，支持桌面端与移动端多终端同时接入。',
      },
      {
        question: '速界的节点流量倍率是多少？',
        answer: '不同节点倍率请以速界官网登录后节点列表或订阅分组中的实时标注为准。',
      },
    ]),
    verificationSource: '官网线路检测入口实测（2026-12-12）+ 公开品牌资料整合',
    lastVerifiedAt: '2026-12-12',
  },
  {
    order: 5,
    slug: 'kuaili',
    name: '快狸',
    isFeatured: false,
    logo: '/images/brands/kuaili.webp',
    cardSummary:
      '快狸主打新手友好、低门槛月付（¥15/月 50GB 起）与标准一键订阅，采用 BGP 三网优化中转搭配专线备份，覆盖 140+ 节点且不限同时在线设备数，提供 50GB 至 500GB 四档月付方案。',
    detailSummary:
      '快狸定位于新手友好的轻量入门与高性价比月付机场服务，通过 ¥15/月（50GB）的月猩小包降低了初次体验网络代理的试错门槛，并向上延伸出小狸基础版（¥22/月 100GB）、灵狸标准版（¥35/月 250GB）及夜狸强化版（¥95/月 500GB）。线路方面采用国内 BGP 三网优化中转搭配专线备份节点，公开资料标注覆盖 140+ 节点且不限制同时在线设备数量。',
    positioning: 'BGP 三网优化 + 专线备份 · 低门槛月付 · 不限设备',
    officialUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    officialDomain: 'yj2081.kuailiaff.com',
    gatewayTitle: '快狸 线路检测',
    supportEntry: '登录快狸官网控制台后通过工单系统咨询',
    plans: [
      { name: '月猩小包', monthlyPrice: 15, monthlyTraffic: '50GB / 月', validity: '30 天周期重置' },
      { name: '小狸基础版', monthlyPrice: 22, monthlyTraffic: '100GB / 月', validity: '30 天周期重置' },
      { name: '灵狸标准版', monthlyPrice: 35, monthlyTraffic: '250GB / 月', validity: '30 天周期重置' },
      { name: '夜狸强化版', monthlyPrice: 95, monthlyTraffic: '500GB / 月', validity: '30 天周期重置' },
    ],
    trafficValidity: '月付套餐按 30 天或自然月周期重置，不结转',
    expiryRule: '到期后未续费则停止节点服务',
    trafficResetRule: '按月周期自动重置流量',
    upgradeRule: '可在官网控制台切换或升级至更高流量档位',
    refundPolicy: '虚拟订阅商品开通后一般不支持退款，建议先选 ¥15 月猩小包试用',
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '140+ 节点'],
    nodeCoverageNote: '公开资料标注覆盖 140+ 节点，覆盖港、台、日、新、美等常用地区。',
    lineArchitecture: 'BGP 三网优化中转 + 专线备份',
    lineTags: ['BGP 中转', '专线备份', '¥15 起步', '不限设备数'],
    protocols: ['Shadowsocks', 'Trojan'],
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash', 'sing-box'],
    clientSupportMatrix: [
      { client: 'Clash Verge Rev', status: '订阅格式兼容', note: '粘贴订阅链接即可导入' },
      { client: 'Mihomo', status: '订阅格式兼容', note: '兼容标准 YAML 配置' },
      { client: 'Shadowrocket', status: '订阅格式兼容', note: 'iOS 端支持一键或复制订阅导入' },
      { client: 'v2rayN', status: '订阅格式兼容', note: 'Windows 端支持通用订阅' },
      { client: 'FlClash', status: '订阅格式兼容', note: '跨平台 URL 导入即用' },
      { client: 'sing-box', status: '订阅格式兼容', note: '支持标准兼容配置' },
    ],
    windowsSupport: '订阅格式兼容（Clash Verge Rev / v2rayN / FlClash）',
    macosSupport: '订阅格式兼容（Clash Verge Rev / Mihomo / FlClash）',
    iosSupport: '订阅格式兼容（Shadowrocket）',
    androidSupport: '订阅格式兼容（FlClash / v2rayNG）',
    deviceLimit: '不限同时在线设备数',
    aiCompatibility: '支持常见 AI 服务访问',
    streamingCompatibility: '支持常规流媒体解锁',
    afterSalesNote: '通过官网控制台工单系统获取支持。',
    features: [
      '¥15/月（50GB）低门槛入门，适合新手先月付试错',
      'BGP 三网优化中转搭配专线备份，覆盖 140+ 节点',
      '不限同时在线设备数，提供 50GB–500GB 多档月付方案',
    ],
    pros: ['官方入口实测可正常打开（HTTP 200）', '入门月付价格门槛较低，适合轻量试用', '不限同时在线设备数'],
    cons: ['具体节点倍率与一次性流量包上架状态以官网控制台实时显示为准', '重度 4K 视频用户需选择 250GB 以上档位'],
    scenarios: ['日常网络使用', 'Windows 网络配置', '便宜梯子入门'],
    detailedSections: buildSections({
      name: '快狸',
      domain: 'yj2081.kuailiaff.com',
      gateway: '快狸 线路检测',
      line: 'BGP 三网优化中转 + 专线备份',
      lineDetail:
        '快狸主打新手友好与低门槛月付试错，适合初次尝试代理订阅、每月仅需 50GB–100GB 流量的用户，也提供 250GB 与 500GB 档位满足日常追剧与多设备共享需求。',
      plansText:
        '公开参考资料显示，快狸月付档位包括月猩小包 ¥15（50GB/月）、小狸基础版 ¥22（100GB/月）、灵狸标准版 ¥35（250GB/月）以及夜狸强化版 ¥95（500GB/月）。',
      trafficRule:
        '周期套餐按月重置，具体节点倍率与是否存在不限时包需登录后在官网「购买订阅」页面核对。',
      regionsText:
        '公开资料标注覆盖 140+ 节点，涵盖香港、台湾、日本、新加坡与美国等常用区域。',
      protocolsText:
        '采用 Shadowsocks 与 Trojan 等经典稳定协议，在各类老旧或新版代理客户端中均具备极高的兼容性。',
      deviceText:
        '支持 Windows、macOS、iOS 与 Android 全平台，公开资料标注不限同时在线设备数量。',
      scenariosText:
        '适合日常网页检索、学术资料查阅、轻度 AI 工具使用以及入门级多端联网需求。',
      choiceText:
        '新手建议直接从 ¥15/月的月猩小包开始试用一周到一月，确认本地网络连通率后，再根据实际流量消耗决定是否升级至 ¥22 或 ¥35 档位。',
      limitsText:
        '不同节点可能存在倍率差异，请以控制台节点列表标注为准；严禁多人拼车公开分享订阅。',
      checklistText:
        '下单前请确认：1. 官网实时在售档位与价格；2. 常用节点倍率；3. 本地设备已备好 Clash Verge Rev 或 Shadowrocket。',
      sourceNote:
        '官方入口核验来源：yj2081.kuailiaff.com（2026-12-12 实测 HTTP 200，标题 快狸 线路检测）；套餐参数参考公开行业资料整理，实际以官网控制台为准。',
    }),
    faqs: makeFaqs('快狸', [
      {
        question: '快狸最便宜的月付套餐是多少？',
        answer: '公开资料标注其入门档「月猩小包」为 ¥15/月（50GB/月），适合低预算初次试错，具体实时价格以官网控制台为准。',
      },
      {
        question: '快狸限制同时在线设备数吗？',
        answer: '公开资料标注快狸不限同时在线设备数量，个人手机与电脑可共用同一订阅。',
      },
      {
        question: '快狸支持 Clash Verge Rev 和小火箭吗？',
        answer: '支持，采用 Shadowsocks 与 Trojan 标准订阅输出，可直接导入 Clash Verge Rev 与 Shadowrocket。',
      },
      {
        question: '快狸有 250GB 以上的大流量套餐吗？',
        answer: '有的，灵狸标准版提供 250GB/月（¥35），夜狸强化版提供 500GB/月（¥95）。',
      },
    ]),
    verificationSource: '官网线路检测入口实测（2026-12-12）+ 公开品牌资料整合',
    lastVerifiedAt: '2026-12-12',
  },
  {
    order: 6,
    slug: 'kexinyun',
    name: '可信云',
    isFeatured: false,
    logo: '/images/brands/kexinyun.webp',
    cardSummary:
      '可信云采用 IEPL 专线架构，支持 VLESS 与 Trojan 现代加密协议，覆盖 110+ 节点。提供 ¥15/月小流量包与 ¥96/年小流量包（60GB/月），最高支持 600GB/月，兼顾隐私加密与小流量轻量用户需求。',
    detailSummary:
      '可信云（Kosing）强调高强度加密传输与无日志隐私策略，底层采用 IEPL 专线搭配 VLESS 与 Trojan 现代协议，覆盖 110+ 全球热门节点。套餐设计上既照顾了轻度查阅资料的用户（提供 ¥15/月及 ¥96/年的 60GB 小流量包），也提供基础版（¥25/月 150GB）、标准版（¥50/月 300GB）与专业版（¥100/月 600GB）等常规月付选择。',
    positioning: 'IEPL 专线 · VLESS / Trojan · 小流量入门友好',
    officialUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    officialDomain: 'shadow_vps.kosingaff.com',
    gatewayTitle: '可信云 线路检测',
    supportEntry: '登录可信云官网控制台后通过工单系统咨询',
    plans: [
      { name: '月付小流量包', monthlyPrice: 15, annualPrice: 96, monthlyTraffic: '60GB / 月', validity: '30 天 / 365 天' },
      { name: '基础版', monthlyPrice: 25, monthlyTraffic: '150GB / 月', validity: '30 天周期重置' },
      { name: '标准版', monthlyPrice: 50, monthlyTraffic: '300GB / 月', validity: '30 天周期重置' },
      { name: '专业版', monthlyPrice: 100, monthlyTraffic: '600GB / 月', validity: '30 天周期重置' },
    ],
    trafficValidity: '周期套餐按月度重置，未用完流量不结转',
    expiryRule: '到期后未续费则停止服务',
    trafficResetRule: '按月周期自动重置流量额度',
    upgradeRule: '支持在官网控制台升级至更高档位',
    refundPolicy: '虚拟订阅商品开通后一般不支持退款，建议先选 ¥15 月付小流量包测试',
    regions: ['香港', '日本', '新加坡', '美国', '110+ 节点'],
    nodeCoverageNote: '公开资料标注覆盖 110+ 节点，涵盖港、日、新、美等核心地区。',
    lineArchitecture: 'IEPL 专线',
    lineTags: ['IEPL 专线', 'VLESS', 'Trojan', '小流量包'],
    protocols: ['VLESS', 'Trojan'],
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash', 'sing-box'],
    clientSupportMatrix: [
      { client: 'Clash Verge Rev', status: '订阅格式兼容', note: 'Mihomo 内核原生支持 VLESS 与 Trojan' },
      { client: 'Mihomo', status: '订阅格式兼容', note: '完整兼容现代协议与分流规则' },
      { client: 'Shadowrocket', status: '订阅格式兼容', note: 'iOS 端支持 VLESS/Trojan 订阅导入' },
      { client: 'v2rayN', status: '订阅格式兼容', note: 'Windows 端支持 Xray/Mihomo 内核导入' },
      { client: 'FlClash', status: '订阅格式兼容', note: '跨平台支持良好' },
      { client: 'sing-box', status: '订阅格式兼容', note: '原生支持 VLESS 与 Trojan' },
    ],
    windowsSupport: '订阅格式兼容（Clash Verge Rev / v2rayN / FlClash）',
    macosSupport: '订阅格式兼容（Clash Verge Rev / Mihomo / FlClash）',
    iosSupport: '订阅格式兼容（Shadowrocket / sing-box）',
    androidSupport: '订阅格式兼容（FlClash / Mihomo 系客户端）',
    deviceLimit: '多设备支持（具体同时在线上限以官网控制台实时说明为准）',
    aiCompatibility: '支持主流 AI 工具访问',
    streamingCompatibility: '支持主流流媒体解锁',
    afterSalesNote: '通过官网控制台工单系统获取支持。',
    features: [
      '采用 IEPL 专线传输搭配 VLESS / Trojan 现代协议',
      '提供 ¥15/月（60GB）与 ¥96/年小流量包，最高支持 600GB/月',
      '注重加密传输隐私与标准订阅生态兼容',
    ],
    pros: ['官方入口状态正常（HTTP 200）', '小流量月付与年付入门门槛亲民', 'VLESS/Trojan 协议现代安全'],
    cons: ['节点倍率与具体同时在线设备数上限需登录官网面板核验', '旧版原版 Clash 客户端无法兼容 VLESS 节点'],
    scenarios: ['日常网络使用', '跨境办公', 'AI 工具使用'],
    detailedSections: buildSections({
      name: '可信云',
      domain: 'shadow_vps.kosingaff.com',
      gateway: '可信云 线路检测',
      line: 'IEPL 专线',
      lineDetail:
        '可信云（Kosing）定位于注重加密隐私与现代协议兼容性的 IEPL 专线机场，尤其适合每月流量在 60GB 左右、希望以较低年付或月付成本稳定查阅资料与使用 AI 工具的用户。',
      plansText:
        '公开参考资料显示，可信云提供月付小流量包 ¥15（60GB/月，对应年付 ¥96）、基础版 ¥25（150GB/月）、标准版 ¥50（300GB/月）及专业版 ¥100（600GB/月）。',
      trafficRule:
        '各节点具体流量倍率及同时在线设备限制需登录后在官网控制台核对；周期流量按月重置不结转。',
      regionsText:
        '公开资料标注覆盖 110+ 节点，主力分布在亚太与北美主流地区。',
      protocolsText:
        '支持 VLESS 与 Trojan 现代 TLS 加密协议，抗特征干扰能力较强，建议搭配基于 Mihomo、Xray-core 或 sing-box 的新版客户端使用。',
      deviceText:
        '支持 Windows、macOS、iOS 与 Android 主流客户端，具体允许同时在线的设备数量请以官网控制台公告为准。',
      scenariosText:
        '适合学术检索、跨境办公文档协作、ChatGPT/Gemini 等 AI 工具交互以及日常网页浏览。',
      choiceText:
        '首次接入建议先买 ¥15/月小流量包验证本地晚高峰稳定性与设备限制；确认满足需求后，轻度用户可评估 ¥96/年的小流量年付档位。',
      limitsText:
        '由于采用 VLESS 等现代协议，请勿使用已停止维护的旧版原版 Clash；同时在线设备数上限需在官网面板内确认。',
      checklistText:
        '付款前请确认：1. 官网面板中的同时在线设备数限制；2. 节点流量倍率；3. 本地客户端已升级至 Clash Verge Rev / Shadowrocket / FlClash 等新版软件。',
      sourceNote:
        '官方入口核验来源：shadow_vps.kosingaff.com（2026-12-12 实测 HTTP 200，标题 可信云 线路检测）；套餐参数参考公开行业资料整理，实际以官网控制台为准。',
    }),
    faqs: makeFaqs('可信云', [
      {
        question: '可信云的 ¥15 月付小流量包包含多少流量？',
        answer: '公开资料标注其月付小流量包为 ¥15/月（60GB/月），对应年付参考价为 ¥96/年。',
      },
      {
        question: '可信云支持 VLESS 协议吗？',
        answer: '支持。公开资料标注可信云支持 VLESS 与 Trojan 协议，推荐使用 Clash Verge Rev、FlClash、sing-box 或最新版 Shadowrocket。',
      },
      {
        question: '可信云限制同时在线设备数吗？',
        answer: '具体同时在线设备数上限未在未登录网关页披露，请在官网注册登录后于控制台内核对。',
      },
      {
        question: '可信云适合哪些使用场景？',
        answer: '适合日常资料检索、跨境办公及 ChatGPT/Gemini 等 AI 工具访问，最高也提供 600GB/月专业版满足较大流量需求。',
      },
    ]),
    verificationSource: '官网线路检测入口实测（2026-12-12）+ 公开品牌资料整合',
    lastVerifiedAt: '2026-12-12',
  },
];
