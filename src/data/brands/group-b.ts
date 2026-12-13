import type { BrandProfile, BrandDetailSection, BrandFaq } from '../brand-config';

function buildSectionsB(cfg: {
  name: string;
  domain: string;
  gateway: string;
  line: string;
  intro2: string;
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
        `${cfg.name}是梯子优选统一收录的 12 家机场品牌档案之一，官方线路检测与注册入口域名为 ${cfg.domain}，经 2026-12-12 实测返回 HTTP 200 正常状态（网关标题：${cfg.gateway}）。`,
        '梯子优选坚持将官网实测入口状态与公开参考资料清晰区分，不虚构未公开披露的具体流量数值或虚假测速排名，确保每条展示信息均可追溯核验。',
      ],
    },
    { title: '2. 品牌服务定位', paragraphs: [cfg.intro2] },
    {
      title: '3. 线路架构解析',
      paragraphs: [
        `${cfg.name}公开资料标注采用${cfg.line}架构。通过国内优质接入层与跨境专线转发，有助于改善普通公网出口在晚高峰时段的跨网拥堵与丢包现象。`,
        '实际连通质量仍取决于用户所在地区宽带运营商（电信/联通/移动）及目标地区节点当前负载，初次接入建议先以月付验证。',
      ],
    },
    {
      title: '4. 套餐价格与周期结构',
      paragraphs: [cfg.plansText, '由于机场套餐档位、流量包与促销活动可能动态更新，请以注册登录官网控制台后的「购买订阅」实时页面为准。'],
    },
    { title: '5. 流量规则与倍率机制', paragraphs: [cfg.trafficRule] },
    { title: '6. 节点地区与覆盖范围', paragraphs: [cfg.regionsText] },
    { title: '7. 代理协议与传输特征', paragraphs: [cfg.protocolsText] },
    {
      title: '8. 客户端兼容矩阵',
      paragraphs: [
        `${cfg.name}输出标准通用订阅格式，在 Clash Verge Rev、Mihomo、Shadowrocket（小火箭）、v2rayN、FlClash 与 sing-box 上均为「订阅格式兼容」。若官方后续发布专属客户端指引，请以官网公告为准。`,
      ],
    },
    { title: '9. 多平台设备支持说明', paragraphs: [cfg.deviceText] },
    { title: '10. 典型使用场景建议', paragraphs: [cfg.scenariosText] },
    { title: '11. 套餐选择决策说明', paragraphs: [cfg.choiceText] },
    { title: '12. 服务限制与客观局限', paragraphs: [cfg.limitsText] },
    { title: '13. 购买前核对事项', paragraphs: [cfg.checklistText] },
    { title: '14. 常见问题（FAQ）', paragraphs: [`以下汇总了用户在了解与使用${cfg.name}时最常咨询的 8 个实际问题。`] },
    { title: '15. 品牌资料来源及更新日期', paragraphs: [cfg.sourceNote] },
  ];
}

function makeFaqsB(name: string, extra: BrandFaq[]): BrandFaq[] {
  return [
    ...extra,
    {
      question: `${name}如何区分官网注册入口与客户端订阅链接？`,
      answer: `本页提供的官方入口用于访问${name}的线路检测与注册登录控制台；订阅链接则是您在购买套餐后，从控制台内部复制并导入 Clash Verge Rev 或 Shadowrocket 的配置地址。`,
    },
    {
      question: `使用${name}时，为什么建议开启「规则（Rule）」分流模式？`,
      answer: '规则模式可让国内网站、微信、网银与本地视频平台直接连接，仅对境外目标走代理节点，既节省流量又避免国内网页变慢。',
    },
    {
      question: `${name}节点连接超时或更新订阅失败怎么处理？`,
      answer: '请先校准设备系统时间（误差需小于 90 秒），再关闭其他冲突 VPN 或浏览器代理插件后点击「更新订阅」重新拉取节点列表。',
    },
    {
      question: `${name}购买后支持无理由退款吗？`,
      answer: '虚拟订阅商品开通后通常不支持无理由退款，建议初次接入先选择月付基础档位实测体验。',
    },
  ];
}

export const BRANDS_GROUP_B: BrandProfile[] = [
  {
    order: 7,
    slug: 'yunjiexian',
    name: '云界线',
    isFeatured: false,
    logo: '/images/brands/yunjiexian.webp',
    cardSummary:
      '云界线主打 IEPL 基础专线方案，覆盖 120+ 节点（含美、日、新、港等主流地区），起步月付参考价 ¥22/月起，支持全平台主流客户端标准订阅导入，适合轻量日常查阅资料或作为第二条备用专线。',
    detailSummary:
      '云界线定位于轻量、务实的 IEPL 基础专线服务，覆盖美国、日本、新加坡、香港等 120+ 主流地区节点。在梯子优选的入口核验中，原始资料中的协议分隔符存在格式异常（https\\:/），经实际域名与跳转测试后，已确认 HTTPS 官方入口（https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT）返回 HTTP 200 并正式启用。月付起步参考价为 ¥22/月起，兼容 Clash Verge Rev、Shadowrocket 等主流客户端，适合日常网页浏览、AI 工具交互或作为主力机场之外的第二条备用专线。',
    positioning: 'IEPL 基础专线 · 120+ 节点 · 轻量备用',
    officialUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    officialDomain: 'youxia01.yunjiexianaff.com',
    originalInputUrl: 'https\\:/youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    gatewayTitle: '线路检测',
    supportEntry: '登录云界线官网控制台后通过工单系统咨询',
    plans: [
      { name: 'IEPL 基础方案', monthlyPrice: 22, monthlyTraffic: '以官网实时档位为准', validity: '30 天周期重置' },
    ],
    trafficValidity: '月付周期套餐按月重置，具体多周期档位以官网控制台为准',
    expiryRule: '到期后未续费则暂停服务',
    trafficResetRule: '按月周期自动重置流量',
    upgradeRule: '支持在官网控制台升级或续费套餐',
    refundPolicy: '虚拟订阅商品开通后一般不支持退款，建议先以基础月付测试',
    regions: ['美国', '日本', '新加坡', '香港', '120+ 节点'],
    nodeCoverageNote: '公开资料标注覆盖 120+ 节点，含美/日/新/港等主流地区（完整清单以官网为准）。',
    lineArchitecture: 'IEPL 基础专线',
    lineTags: ['IEPL 专线', '120+ 节点', 'HTTPS 核验', '轻量备用'],
    protocols: ['Shadowsocks', 'Trojan'],
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash', 'sing-box'],
    clientSupportMatrix: [
      { client: 'Clash Verge Rev', status: '订阅格式兼容', note: '支持标准 Clash 订阅导入' },
      { client: 'Mihomo', status: '订阅格式兼容', note: '兼容通用 YAML 配置' },
      { client: 'Shadowrocket', status: '订阅格式兼容', note: 'iOS 端支持 Subscribe 导入' },
      { client: 'v2rayN', status: '订阅格式兼容', note: 'Windows 端支持通用订阅' },
      { client: 'FlClash', status: '订阅格式兼容', note: '跨平台支持良好' },
      { client: 'sing-box', status: '订阅格式兼容', note: '支持标准兼容配置' },
    ],
    windowsSupport: '订阅格式兼容（Clash Verge Rev / v2rayN / FlClash）',
    macosSupport: '订阅格式兼容（Clash Verge Rev / Mihomo / FlClash）',
    iosSupport: '订阅格式兼容（Shadowrocket）',
    androidSupport: '订阅格式兼容（FlClash / v2rayNG）',
    deviceLimit: '支持全平台通用客户端多端接入（具体并发上限以官网说明为准）',
    aiCompatibility: '支持日常 AI 工具连接',
    streamingCompatibility: '支持主流地区流媒体访问',
    afterSalesNote: '通过官网控制台工单系统获取支持。',
    features: [
      'IEPL 基础专线架构，公开参考资料标注 120+ 节点',
      '已核验 HTTPS 官方入口可正常访问并保留原始参数',
      '适合轻量日常跨境访问或作为主机场之外的备用线路',
    ],
    pros: ['HTTPS 入口实测返回 HTTP 200', '标准订阅流程易于上手', '适合充当第二条 IEPL 备用专线'],
    cons: ['详细月度流量额度、长周期折扣与节点倍率需登录官网控制台后确认'],
    scenarios: ['日常网络使用', 'iPhone 订阅配置', '备用线路'],
    detailedSections: buildSectionsB({
      name: '云界线',
      domain: 'youxia01.yunjiexianaff.com',
      gateway: '线路检测',
      line: 'IEPL 基础专线',
      intro2:
        '云界线定位于轻量稳定的 IEPL 基础专线方案，适合对节点数量要求适中、希望以 ¥22/月左右起步价获取日常资料检索或备用专线能力的用户。',
      plansText:
        '公开参考资料显示云界线 IEPL 基础方案月付参考起步价为 ¥22/月起，具体月度流量额度、季付/年付或一次性流量包配置需登录后在官网控制台核对。',
      trafficRule:
        '未在未登录网关页披露具体流量上限与节点倍率，下单前请务必在官网结算页核对当月流量额度与常用节点倍率标识。',
      regionsText:
        '公开资料标注覆盖 120+ 节点，主要分布在美国、日本、新加坡与香港等核心区域。',
      protocolsText:
        '采用 Shadowsocks 与 Trojan 协议，在桌面与移动端各类客户端中拥有广泛的兼容性。',
      deviceText:
        '支持 Windows、macOS、iOS 与 Android 主流第三方订阅客户端，具体同时在线设备数限制以官网控制台为准。',
      scenariosText:
        '适合日常网页浏览、AI 工具（ChatGPT/Gemini）辅助及作为其他主力机场的应急备用方案。',
      choiceText:
        '建议先通过本页核验的 HTTPS 官方入口注册账号，进入控制台查看实时套餐流量的性价比后再购买基础月付档位。',
      limitsText:
        '原始资料中存在协议斜杠书写异常（https\\:/），本站已实测修正为标准 https:// 入口；其余未公开的流量与并发细则请以官网公告为准。',
      checklistText:
        '付款前请核对：1. 具体每月流量 GB 数；2. 节点倍率是否为 1.0x；3. 同时在线设备数量上限。',
      sourceNote:
        '官方入口核验来源：https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT（2026-12-12 实测 HTTP 200）；套餐参考信息整理自公开资料，实际以官网控制台为准。',
    }),
    faqs: makeFaqsB('云界线', [
      {
        question: '云界线官网为什么有时打不开？',
        answer: '原始地址若带有反斜杠异常格式会导致浏览器无法识别，请使用本页已实测验证的 HTTPS 官方入口访问线路检测页。',
      },
      {
        question: '云界线的月付起步价格是多少？',
        answer: '公开参考资料标注其 IEPL 基础方案起步参考价为 ¥22/月起，具体实时价格与流量配额请登录后在官网控制台查看。',
      },
      {
        question: '云界线适合用来做主力还是备用线路？',
        answer: '其定位为轻量 IEPL 基础专线，既可用于日常网页浏览与 AI 检索，也非常适合作为主力机场之外的第二条备用专线。',
      },
      {
        question: '云界线支持 iPhone 小火箭吗？',
        answer: '支持。在官网开通服务后复制订阅链接，粘贴到 Shadowrocket 的 Subscribe 栏即可。',
      },
    ]),
    verificationSource: '官网 HTTPS 线路检测入口实测（2026-12-12）+ 公开品牌资料整合',
    lastVerifiedAt: '2026-12-12',
  },
  {
    order: 8,
    slug: 'dalaoyun',
    name: '大佬云',
    isFeatured: false,
    logo: '/images/brands/dalaoyun.webp',
    cardSummary:
      '大佬云采用多线 IEPL 专线结合多地 BGP 节点架构，公开参考资料标注覆盖 180+ 全球节点，起步月付参考价 ¥23/月起，支持家庭多终端并发、ChatGPT 等 AI 工具及高清流媒体使用。',
    detailSummary:
      '大佬云在节点基数与多端并发能力上具备较强辨识度，其网络架构结合了多线 IEPL 专线与多地 BGP 入口节点，公开参考资料标注覆盖 180+ 全球节点。起步月付参考价为 ¥23/月起，支持家庭或个人多终端同时在线并发使用，兼容 Clash Verge Rev、Mihomo、Shadowrocket、v2rayN 与 sing-box 等主流客户端，适合有高清流媒体播放、AI 工具交互及多设备日常联网需求的群体。',
    positioning: '多线 IEPL + 多地 BGP · 180+ 节点 · 多终端并发',
    officialUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    officialDomain: 'liu01.dalaoyunaff.com',
    gatewayTitle: '大佬云线路检测',
    supportEntry: '登录大佬云官网控制台后通过工单系统咨询',
    plans: [
      { name: '多线 IEPL 起步档', monthlyPrice: 23, monthlyTraffic: '以官网实时档位为准', validity: '30 天周期重置' },
    ],
    trafficValidity: '周期套餐按月度重置，具体档位以官网控制台为准',
    expiryRule: '到期后未续费则暂停服务',
    trafficResetRule: '按月周期自动重置流量',
    upgradeRule: '支持在官网控制台变更套餐',
    refundPolicy: '虚拟订阅商品开通后一般不支持退款，建议先选月付测试',
    regions: ['香港', '日本', '新加坡', '美国', '180+ 节点'],
    nodeCoverageNote: '公开资料标注覆盖全球 180+ 节点，完整地区清单以官网控制台为准。',
    lineArchitecture: '多线 IEPL 专线 + 多地 BGP 节点',
    lineTags: ['多线 IEPL', '多地 BGP', '180+ 节点', '多端并发'],
    protocols: ['Shadowsocks', 'Trojan', 'V2Ray'],
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash', 'sing-box'],
    clientSupportMatrix: [
      { client: 'Clash Verge Rev', status: '订阅格式兼容', note: '支持桌面端标准订阅导入' },
      { client: 'Mihomo', status: '订阅格式兼容', note: '兼容通用规则分流' },
      { client: 'Shadowrocket', status: '订阅格式兼容', note: 'iOS 端支持标准订阅导入' },
      { client: 'v2rayN', status: '订阅格式兼容', note: 'Windows 端支持通用订阅' },
      { client: 'FlClash', status: '订阅格式兼容', note: '跨平台支持良好' },
      { client: 'sing-box', status: '订阅格式兼容', note: '支持兼容配置导入' },
    ],
    windowsSupport: '订阅格式兼容（Clash Verge Rev / v2rayN / FlClash）',
    macosSupport: '订阅格式兼容（Clash Verge Rev / Mihomo / FlClash）',
    iosSupport: '订阅格式兼容（Shadowrocket）',
    androidSupport: '订阅格式兼容（FlClash / v2rayNG）',
    deviceLimit: '支持家庭多终端同时在线使用（具体上限以官网公告为准）',
    aiCompatibility: '支持 ChatGPT 等主流 AI 工具',
    streamingCompatibility: '支持高清流媒体平台解锁',
    afterSalesNote: '通过官网控制台工单系统获取支持。',
    features: [
      '多线 IEPL + 多地 BGP 架构，公开资料标注覆盖 180+ 全球节点',
      '支持家庭多设备同时在线并发，覆盖主流桌面与移动客户端',
    ],
    pros: ['官方入口响应正常（HTTP 200，标题 大佬云线路检测）', '180+ 节点基数较大且支持多终端并发'],
    cons: ['具体套餐流量额度、长周期定价与节点倍率需在官方后台内确认'],
    scenarios: ['日常网络使用', '流媒体使用', '多设备网络连接'],
    detailedSections: buildSectionsB({
      name: '大佬云',
      domain: 'liu01.dalaoyunaff.com',
      gateway: '大佬云线路检测',
      line: '多线 IEPL 专线 + 多地 BGP 节点',
      intro2:
        '大佬云面向注重节点冗余度与家庭多设备同时在线体验的用户，以 180+ 节点的较广覆盖面和多线 IEPL 架构为主要特色。',
      plansText:
        '公开参考资料显示大佬云多线 IEPL 起步档月付参考价为 ¥23/月起，具体不同流量梯度的实时报价、年付折扣及优惠规则请在官网登录后查看。',
      trafficRule:
        '具体每月流量配额与节点倍率未在未登录态披露，请在官网「购买订阅」页面核对各档位流量与节点分组倍率。',
      regionsText:
        '公开资料标注覆盖全球 180+ 节点，涵盖香港、日本、新加坡、美国等主力区域。',
      protocolsText:
        '支持 Shadowsocks、Trojan 与 V2Ray 等主流协议，兼容各类常用桌面与移动端客户端。',
      deviceText:
        '适合家庭多台手机、笔记本与平板同时在线接入，具体设备并发限制仍建议在官网用户中心确认。',
      scenariosText:
        '适合家庭多设备共享、日常高清流媒体播放以及 ChatGPT 等 AI 工具使用。',
      choiceText:
        '建议先在官网核对入门月付档位的具体流量额度与倍率，确认符合家庭总用量后再开通月付体验。',
      limitsText:
        '请勿将个人订阅分享给陌生人或用于高并发爬虫采集，以免触发风控限制。',
      checklistText:
        '购买前请确认：1. 当月流量额度是否满足多设备总消耗；2. 节点倍率标注；3. 最新可用官网域名。',
      sourceNote:
        '官方入口核验来源：liu01.dalaoyunaff.com（2026-12-12 实测 HTTP 200，标题 大佬云线路检测）；参考资料来自公开行业整理，实际以官网控制台为准。',
    }),
    faqs: makeFaqsB('大佬云', [
      {
        question: '大佬云有多少个节点？',
        answer: '公开参考资料标注大佬云覆盖全球 180+ 节点，实际实时在线节点数以官网面板与订阅列表为准。',
      },
      {
        question: '大佬云支持家庭多设备同时使用吗？',
        answer: '公开资料标注其支持家庭多终端同时在线使用，具体设备上限建议在官网控制台用户条款中核对。',
      },
      {
        question: '大佬云起步月付参考价是多少？',
        answer: '公开参考资料标注多线 IEPL 起步档为 ¥23/月起，实时定价以官网控制台为准。',
      },
      {
        question: '大佬云支持哪些主流客户端？',
        answer: '兼容 Clash Verge Rev、Mihomo、Shadowrocket、v2rayN、FlClash 与 sing-box。',
      },
    ]),
    verificationSource: '官网线路检测入口实测（2026-12-12）+ 公开品牌资料整合',
    lastVerifiedAt: '2026-12-12',
  },
  {
    order: 9,
    slug: 'huanqiuti',
    name: '环球梯',
    isFeatured: false,
    logo: '/images/brands/huanqiuti.webp',
    cardSummary:
      '环球梯采用 BGP 中转搭配 IEPL 专线混合架构，覆盖 100+ 主流热门地区节点，起步月付参考价 ¥22/月起，配置简单易上手，适合首次尝试代理订阅、轻办公与普通网页浏览用户。',
    detailSummary:
      '环球梯采用 BGP 中转与 IEPL 专线混合架构，公开资料标注覆盖 100+ 主流热门地区节点（主要集中于香港、日本、新加坡、美国等高频区域）。其定位偏向轻办公入门与日常网页检索，起步月付参考价为 ¥22/月起，全平台兼容 Clash Verge Rev、Shadowrocket、v2rayN 等标准客户端。对于不需要冷门小众国家节点、追求开箱即用的用户而言，是一个结构简洁的常规备选品牌。',
    positioning: 'BGP + IEPL 混合 · 100+ 节点 · 轻办公入门',
    officialUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    officialDomain: '123pps01.huanqiutiaff.com',
    gatewayTitle: '环球梯线路线路检测',
    supportEntry: '登录环球梯官网控制台后通过工单系统咨询',
    plans: [
      { name: 'BGP+IEPL 入门档', monthlyPrice: 22, monthlyTraffic: '以官网实时档位为准', validity: '30 天周期重置' },
    ],
    trafficValidity: '周期套餐按月重置，具体档位以官网控制台为准',
    expiryRule: '到期后未续费则暂停节点访问',
    trafficResetRule: '按月周期自动重置流量',
    upgradeRule: '支持在官网控制台调整套餐',
    refundPolicy: '虚拟订阅商品开通后一般不支持退款，建议先选月付测试',
    regions: ['香港', '日本', '新加坡', '美国', '100+ 节点'],
    nodeCoverageNote: '公开资料标注覆盖 100+ 主流热门地区节点，冷门小众国家覆盖相对有限。',
    lineArchitecture: 'BGP 中转 + IEPL 专线混合架构',
    lineTags: ['BGP 中转', 'IEPL 混合', '100+ 节点', '轻办公'],
    protocols: ['Shadowsocks', 'Trojan'],
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash', 'sing-box'],
    clientSupportMatrix: [
      { client: 'Clash Verge Rev', status: '订阅格式兼容', note: '支持桌面端标准订阅导入' },
      { client: 'Mihomo', status: '订阅格式兼容', note: '兼容通用配置' },
      { client: 'Shadowrocket', status: '订阅格式兼容', note: 'iOS 端支持标准订阅导入' },
      { client: 'v2rayN', status: '订阅格式兼容', note: 'Windows 端支持通用订阅' },
      { client: 'FlClash', status: '订阅格式兼容', note: '跨平台支持良好' },
      { client: 'sing-box', status: '订阅格式兼容', note: '支持兼容配置' },
    ],
    windowsSupport: '订阅格式兼容（Clash Verge Rev / v2rayN / FlClash）',
    macosSupport: '订阅格式兼容（Clash Verge Rev / Mihomo / FlClash）',
    iosSupport: '订阅格式兼容（Shadowrocket）',
    androidSupport: '订阅格式兼容（FlClash / v2rayNG）',
    deviceLimit: '支持全平台主流客户端接入（具体并发数以官网为准）',
    aiCompatibility: '支持常见 AI 网页工具访问',
    streamingCompatibility: '支持主流地区高清视频播放',
    afterSalesNote: '通过官网控制台工单系统获取支持。',
    features: [
      'BGP 中转 + IEPL 混合架构，覆盖 100+ 主流热门地区',
      '官方入口标识「环球梯线路线路检测」，提供动态线路调度',
    ],
    pros: ['官方入口实测连通正常（HTTP 200）', '入门配置简单，适配常见主流客户端'],
    cons: ['冷门小众国家节点覆盖较少，具体套餐流量额度需登录官网确认'],
    scenarios: ['日常网络使用', 'macOS 网络代理', '轻办公'],
    detailedSections: buildSectionsB({
      name: '环球梯',
      domain: '123pps01.huanqiutiaff.com',
      gateway: '环球梯线路线路检测',
      line: 'BGP 中转 + IEPL 专线混合架构',
      intro2:
        '环球梯定位于面向轻办公与常规网页浏览用户的入门级混合专线服务，节点聚焦在亚太与北美热门地区，配置逻辑简单清晰。',
      plansText:
        '公开参考资料显示环球梯 BGP+IEPL 入门档月付参考价为 ¥22/月起，具体各档位流量与长周期优惠需登录后在官网核对。',
      trafficRule:
        '具体月度流量包大小及节点倍率以官网面板实时展示为准，建议下单前先确认常用节点的倍率标注。',
      regionsText:
        '公开资料标注覆盖 100+ 节点，聚焦香港、日本、新加坡、美国等高频使用地区。',
      protocolsText:
        '采用 Shadowsocks 与 Trojan 协议，在 macOS、Windows 与 iPhone 上均能快速导入运行。',
      deviceText:
        '兼容全平台主流第三方代理软件，具体同时在线设备数上限以官网说明为准。',
      scenariosText:
        '适合日常轻办公、跨区资料查阅、常规 AI 工具及主流地区视频播放。',
      choiceText:
        '如果你只需要港、日、新、美等常用地区节点，建议通过官网入口核对入门月付档位的流量配额后再起步体验。',
      limitsText:
        '冷门地区节点较少，如有特定小众国家 IP 需求请先登录官网查看实时节点列表后再决定是否购买。',
      checklistText:
        '付款前请确认：1. 节点列表是否包含你需要的地区；2. 月度流量额度与倍率；3. 设备同时在线限制。',
      sourceNote:
        '官方入口核验来源：123pps01.huanqiutiaff.com（2026-12-12 实测 HTTP 200，标题 环球梯线路线路检测）；参考资料整理自公开渠道，实际以官网为准。',
    }),
    faqs: makeFaqsB('环球梯', [
      {
        question: '环球梯适合哪些地区访问需求？',
        answer: '主要覆盖香港、日本、新加坡、美国等 100+ 主流热门地区节点，适合常规轻办公与日常浏览；冷门国家覆盖相对有限。',
      },
      {
        question: '环球梯支持 macOS 吗？',
        answer: '支持。macOS 用户可安装 Clash Verge Rev 或 FlClash 后直接导入环球梯官网订阅链接。',
      },
      {
        question: '环球梯起步月付参考价是多少？',
        answer: '公开资料标注 BGP+IEPL 入门档为 ¥22/月起，实际价格与活动请以官网控制台为准。',
      },
      {
        question: '环球梯使用什么代理协议？',
        answer: '采用 Shadowsocks 与 Trojan 协议，主流客户端均无需额外折腾即可直接兼容。',
      },
    ]),
    verificationSource: '官网线路检测入口实测（2026-12-12）+ 公开品牌资料整合',
    lastVerifiedAt: '2026-12-12',
  },
  {
    order: 10,
    slug: 'shandianshu',
    name: '闪电鼠',
    isFeatured: false,
    logo: '/images/brands/shandianshu.webp',
    cardSummary:
      '闪电鼠采用 IEPL 双入口冗余架构以降低单点故障风险，覆盖 110+ 节点，起步月付参考价 ¥22/月起，兼容全平台标准客户端，适合注重日常办公连接连续性与 4K 视频播放的用户。',
    detailSummary:
      '闪电鼠在网络架构上突出“IEPL 双入口冗余”设计，通过配置多组国内接入入口降低单一机房例行维护或线路波动导致的断流风险。公开参考资料标注其覆盖 110+ 节点，起步月付参考价为 ¥22/月起，支持 Shadowsocks 与 Trojan 协议，兼容 Clash Verge Rev、Shadowrocket、v2rayN、FlClash 与 sing-box 等主流软件，适合日常跨境办公及 4K 高清流媒体观看需求。',
    positioning: 'IEPL 双入口冗余 · 110+ 节点 · 稳定主线',
    officialUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    officialDomain: 'eothvip01.shandianshuaff.com',
    gatewayTitle: '闪电鼠线路检测',
    supportEntry: '登录闪电鼠官网控制台后通过工单系统咨询',
    plans: [
      { name: 'IEPL 双入口主线档', monthlyPrice: 22, monthlyTraffic: '以官网实时档位为准', validity: '30 天周期重置' },
    ],
    trafficValidity: '周期套餐按月重置，具体档位以官网控制台为准',
    expiryRule: '到期后未续费则暂停服务',
    trafficResetRule: '按月周期自动重置流量',
    upgradeRule: '支持在官网控制台变更或升级套餐',
    refundPolicy: '虚拟订阅商品开通后一般不支持退款，建议先选月付测试',
    regions: ['香港', '日本', '新加坡', '美国', '110+ 节点'],
    nodeCoverageNote: '公开资料标注覆盖 110+ 节点，以主流热门地区为主。',
    lineArchitecture: 'IEPL 双入口冗余专线',
    lineTags: ['IEPL 专线', '双入口冗余', '110+ 节点', '4K 流媒体'],
    protocols: ['Shadowsocks', 'Trojan'],
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash', 'sing-box'],
    clientSupportMatrix: [
      { client: 'Clash Verge Rev', status: '订阅格式兼容', note: '支持标准订阅与自动测速组' },
      { client: 'Mihomo', status: '订阅格式兼容', note: '兼容通用规则分流' },
      { client: 'Shadowrocket', status: '订阅格式兼容', note: 'iOS 端支持标准订阅导入' },
      { client: 'v2rayN', status: '订阅格式兼容', note: 'Windows 端支持通用订阅' },
      { client: 'FlClash', status: '订阅格式兼容', note: '跨平台支持良好' },
      { client: 'sing-box', status: '订阅格式兼容', note: '支持兼容配置' },
    ],
    windowsSupport: '订阅格式兼容（Clash Verge Rev / v2rayN / FlClash）',
    macosSupport: '订阅格式兼容（Clash Verge Rev / Mihomo / FlClash）',
    iosSupport: '订阅格式兼容（Shadowrocket）',
    androidSupport: '订阅格式兼容（FlClash / v2rayNG）',
    deviceLimit: '支持全平台主流客户端接入（具体并发数以官网为准）',
    aiCompatibility: '支持日常 AI 工具使用',
    streamingCompatibility: '支持 4K 高清流媒体播放',
    afterSalesNote: '通过官网控制台工单系统获取支持。',
    features: [
      'IEPL 双入口专线冗余设计，降低单入口维护断连影响',
      '覆盖 110+ 节点，支持自动测速与主流客户端一键订阅',
    ],
    pros: ['官方入口可正常打开（HTTP 200，标题 闪电鼠线路检测）', '双入口冗余提升日常连接稳定性'],
    cons: ['实时流量档位与倍率规则以官网登录后页面为准'],
    scenarios: ['日常网络使用', '跨境办公', '流媒体使用'],
    detailedSections: buildSectionsB({
      name: '闪电鼠',
      domain: 'eothvip01.shandianshuaff.com',
      gateway: '闪电鼠线路检测',
      line: 'IEPL 双入口冗余专线',
      intro2:
        '闪电鼠强调入口链路的高可用性，采用 IEPL 双入口冗余架构降低单点故障影响，适合需要长期保持在线状态的跨境办公与 4K 流媒体用户。',
      plansText:
        '公开参考资料显示闪电鼠 IEPL 双入口主线档月付参考价为 ¥22/月起，具体流量额度与长周期方案请在官网控制台确认。',
      trafficRule:
        '未在未登录页披露具体流量额度与倍率，请在官网「购买订阅」页面核对各档位流量与节点倍率。',
      regionsText:
        '公开资料标注覆盖 110+ 节点，覆盖香港、日本、新加坡与美国等常用区域。',
      protocolsText:
        '支持 Shadowsocks 与 Trojan 协议，可直接在客户端配置 URL-Test 自动测速组以在双入口间自动择优。',
      deviceText:
        '支持 Windows、macOS、iOS 与 Android 全平台主流客户端，具体设备数上限以官网为准。',
      scenariosText:
        '适合日常跨境办公、4K 视频播放与常态化信息检索。',
      choiceText:
        '建议先在官网核对基础月付档位的具体流量配额，导入客户端后开启自动测速组以充分发挥双入口冗余优势。',
      limitsText:
        '具体流量倍率与售后退款规则以官网用户条款为准。',
      checklistText:
        '购买前请核对：1. 具体月流量与重置日期；2. 节点倍率；3. 是否允许当前设备数量同时在线。',
      sourceNote:
        '官方入口核验来源：eothvip01.shandianshuaff.com（2026-12-12 实测 HTTP 200，标题 闪电鼠线路检测）；参考资料整理自公开渠道，实际以官网为准。',
    }),
    faqs: makeFaqsB('闪电鼠', [
      {
        question: '闪电鼠的“IEPL 双入口冗余”有什么实际作用？',
        answer: '当某一条国内入口机房进行常规维护或局部拥堵时，客户端可快速切换至另一组入口节点，降低彻底断联的概率。',
      },
      {
        question: '闪电鼠起步月付参考价是多少？',
        answer: '公开资料标注其 IEPL 双入口主线档为 ¥22/月起，实时定价与流量配额以官网控制台为准。',
      },
      {
        question: '闪电鼠支持 4K 流媒体观看吗？',
        answer: '公开资料标注其支持 4K 高清流媒体播放，建议配合「规则模式」避免国内视频走代理浪费流量。',
      },
      {
        question: '如何在客户端里利用闪电鼠的双入口？',
        answer: '在 Clash Verge Rev 或 Shadowrocket 中选择「自动选择（URL-Test）」策略组即可自动测速并切换延迟最低的入口节点。',
      },
    ]),
    verificationSource: '官网线路检测入口实测（2026-12-12）+ 公开品牌资料整合',
    lastVerifiedAt: '2026-12-12',
  },
  {
    order: 11,
    slug: 'liulianyun',
    name: '榴莲云',
    isFeatured: false,
    logo: '/images/brands/liulianyun.webp',
    cardSummary:
      '榴莲云采用 IPLC / IEPL 组合专线架构，覆盖 120+ 节点且热门地区分布均衡，起步月付参考价 ¥24/月起，侧重高清流媒体播放、AI 工具与日常顺畅浏览。本站已核验并启用其 HTTPS 安全入口。',
    detailSummary:
      '榴莲云采用 IPLC 与 IEPL 组合专线架构，公开参考资料标注覆盖 120+ 全球节点，各热门地区节点配比相对均衡，起步月付参考价为 ¥24/月起，侧重高清流媒体播放、ChatGPT/Gemini 等 AI 工具及日常顺畅浏览体验。需要特别说明的是，经梯子优选技术核验，其原始 HTTP 地址（http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v）在部分环境下会出现 SSL 握手超时，而同域名 HTTPS 地址（https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v）实测返回 HTTP 200（标题：榴莲云线路检测），因此本站正式启用并推荐通过已核验的 HTTPS 入口访问。',
    positioning: 'IPLC / IEPL 组合专线 · 120+ 节点 · 地区均衡',
    officialUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    officialDomain: '853vip01.liulianyunaff.com',
    originalInputUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    gatewayTitle: '榴莲云线路检测',
    supportEntry: '登录榴莲云官网控制台后通过工单系统咨询',
    plans: [
      { name: 'IPLC/IEPL 组合档', monthlyPrice: 24, monthlyTraffic: '以官网实时档位为准', validity: '30 天周期重置' },
    ],
    trafficValidity: '周期套餐按月重置，具体档位以官网控制台为准',
    expiryRule: '到期后未续费则暂停服务',
    trafficResetRule: '按月周期自动重置流量',
    upgradeRule: '支持在官网控制台变更套餐',
    refundPolicy: '虚拟订阅商品开通后一般不支持退款，建议先选月付测试',
    regions: ['香港', '日本', '新加坡', '美国', '120+ 节点'],
    nodeCoverageNote: '公开资料标注覆盖 120+ 节点，美、日、新、港地区分布均衡。',
    lineArchitecture: 'IPLC / IEPL 组合专线',
    lineTags: ['IPLC/IEPL 组合', '120+ 节点', 'HTTPS 核验', '流媒体向'],
    protocols: ['Shadowsocks', 'Trojan'],
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash', 'sing-box'],
    clientSupportMatrix: [
      { client: 'Clash Verge Rev', status: '订阅格式兼容', note: '支持标准订阅导入与规则分流' },
      { client: 'Mihomo', status: '订阅格式兼容', note: '兼容通用 YAML 配置' },
      { client: 'Shadowrocket', status: '订阅格式兼容', note: 'iOS 端支持标准订阅导入' },
      { client: 'v2rayN', status: '订阅格式兼容', note: 'Windows 端支持通用订阅' },
      { client: 'FlClash', status: '订阅格式兼容', note: '跨平台支持良好' },
      { client: 'sing-box', status: '订阅格式兼容', note: '支持兼容配置' },
    ],
    windowsSupport: '订阅格式兼容（Clash Verge Rev / v2rayN / FlClash）',
    macosSupport: '订阅格式兼容（Clash Verge Rev / Mihomo / FlClash）',
    iosSupport: '订阅格式兼容（Shadowrocket）',
    androidSupport: '订阅格式兼容（FlClash / v2rayNG）',
    deviceLimit: '支持全平台主流客户端接入（具体并发数以官网为准）',
    aiCompatibility: '支持主流 AI 工具访问',
    streamingCompatibility: '侧重高清流媒体解锁与稳定播放',
    afterSalesNote: '通过官网控制台工单系统获取支持。',
    features: [
      'IPLC / IEPL 组合专线，覆盖 120+ 节点且热门地区分布均衡',
      '已核验 HTTPS 官方入口可稳定打开并保留原始参数',
    ],
    pros: ['HTTPS 官方入口实测返回 HTTP 200（榴莲云线路检测）', '地区分布均衡，兼顾流媒体与日常浏览'],
    cons: ['原始 HTTP 入口存在握手超时风险，建议统一通过已核验 HTTPS 入口访问', '具体套餐流量额度需登录后查看'],
    scenarios: ['日常网络使用', '流媒体使用', 'AI 工具使用'],
    detailedSections: buildSectionsB({
      name: '榴莲云',
      domain: '853vip01.liulianyunaff.com',
      gateway: '榴莲云线路检测',
      line: 'IPLC / IEPL 组合专线',
      intro2:
        '榴莲云采用 IPLC 与 IEPL 组合专线，节点在美、日、新、港等常用地区配比均衡，重点满足高清流媒体播放与日常 AI 工具接入需求。',
      plansText:
        '公开参考资料显示榴莲云 IPLC/IEPL 组合档月付参考价为 ¥24/月起，具体实时套餐档位、长周期折扣与流量额度需登录后在官网核对。',
      trafficRule:
        '具体每月流量配额与节点倍率未在未登录态披露，请在官网购买页确认流量重置日及倍率标识。',
      regionsText:
        '公开资料标注覆盖 120+ 节点，涵盖香港、日本、新加坡、美国等主力区域，分布相对均衡。',
      protocolsText:
        '采用 Shadowsocks 与 Trojan 协议，兼容桌面与移动端主流开源及商业客户端。',
      deviceText:
        '支持 Windows、macOS、iOS 与 Android 全平台接入，具体并发设备上限以官网说明为准。',
      scenariosText:
        '适合高清流媒体观看、日常跨境浏览与 AI 辅助办公。',
      choiceText:
        '请务必通过本站已核验的 HTTPS 官方入口进入榴莲云控制台，核对月付套餐的具体流量额度后再下单体验。',
      limitsText:
        '原始 HTTP 地址在部分网络环境下存在 TLS 握手超时现象，请勿直接手工输入 http:// 访问，统一使用 HTTPS 入口。',
      checklistText:
        '付款前请确认：1. 是否通过 HTTPS 入口进入官网；2. 具体月度流量 GB 数与倍率；3. 退款规则说明。',
      sourceNote:
        '官方入口核验来源：https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v（2026-12-12 实测 HTTP 200，标题 榴莲云线路检测；原 HTTP 地址握手超时已记录）；参考资料整理自公开渠道。',
    }),
    faqs: makeFaqsB('榴莲云', [
      {
        question: '榴莲云为什么建议使用 HTTPS 入口访问？',
        answer: '经梯子优选 2026-12-12 实测，原始 HTTP 入口在连接时会发生 SSL 握手超时，而同域名 HTTPS 入口可正常加载「榴莲云线路检测」页面。',
      },
      {
        question: '榴莲云的线路类型是什么？',
        answer: '公开资料标注其采用 IPLC / IEPL 组合专线架构，覆盖 120+ 节点。',
      },
      {
        question: '榴莲云起步月付参考价是多少？',
        answer: '公开参考资料标注其 IPLC/IEPL 组合档起步价为 ¥24/月起，实际价格以官网控制台为准。',
      },
      {
        question: '榴莲云适合用来看流媒体吗？',
        answer: '是的，公开资料显示其地区分布较均衡，侧重高清流媒体播放与日常浏览体验。',
      },
    ]),
    verificationSource: '官网 HTTPS 线路检测入口实测（2026-12-12）+ 公开品牌资料整合',
    lastVerifiedAt: '2026-12-12',
  },
  {
    order: 12,
    slug: 'shenxing-jiasu',
    name: '神行加速',
    isFeatured: false,
    logo: '/images/brands/shenxingjiasu.webp',
    cardSummary:
      '神行加速采用 IEPL 智能选路优化专线，覆盖 100+ 节点，起步月付参考价 ¥23/月起，针对手机蜂窝网络（4G/5G）与 Wi-Fi 频繁切换场景做了衔接优化，适合移动办公与多端日常使用。',
    detailSummary:
      '神行加速定位于兼顾移动端友好体验与桌面端兼容的 IEPL 智能选路专线服务。公开参考资料标注其覆盖 100+ 节点，起步月付参考价为 ¥23/月起，特别针对手机和平板用户在外出通勤时蜂窝网络与 Wi-Fi 频繁切换容易断流的场景做了连接衔接优化。在客户端方面，全面兼容 Shadowrocket（小火箭）、FlClash、Clash Verge Rev、v2rayN 与 sing-box，适合移动办公、日常资料查阅及移动端流媒体与 AI 应用接入。',
    positioning: 'IEPL 智能选路 · 100+ 节点 · 移动端友好',
    officialUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    officialDomain: 'fugui0077.shenxingaff.com',
    gatewayTitle: '线路检测',
    supportEntry: '登录神行加速官网控制台后通过工单系统咨询',
    plans: [
      { name: 'IEPL 智能选路档', monthlyPrice: 23, monthlyTraffic: '以官网实时档位为准', validity: '30 天周期重置' },
    ],
    trafficValidity: '周期套餐按月重置，具体档位以官网控制台为准',
    expiryRule: '到期后未续费则暂停服务',
    trafficResetRule: '按月周期自动重置流量',
    upgradeRule: '支持在官网控制台变更套餐',
    refundPolicy: '虚拟订阅商品开通后一般不支持退款，建议先选月付测试',
    regions: ['香港', '日本', '新加坡', '美国', '100+ 节点'],
    nodeCoverageNote: '公开资料标注覆盖 100+ 主流热门地区节点（冷门地区覆盖有限）。',
    lineArchitecture: 'IEPL 智能选路专线',
    lineTags: ['IEPL 智能选路', '100+ 节点', '移动端友好', '切换优化'],
    protocols: ['Shadowsocks', 'Trojan'],
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash', 'sing-box'],
    clientSupportMatrix: [
      { client: 'Clash Verge Rev', status: '订阅格式兼容', note: '支持桌面端标准订阅导入' },
      { client: 'Mihomo', status: '订阅格式兼容', note: '兼容通用配置' },
      { client: 'Shadowrocket', status: '订阅格式兼容', note: 'iPhone 端支持 Subscribe 导入与移动网络切换' },
      { client: 'v2rayN', status: '订阅格式兼容', note: 'Windows 端支持通用订阅' },
      { client: 'FlClash', status: '订阅格式兼容', note: 'Android 端体验轻量友好' },
      { client: 'sing-box', status: '订阅格式兼容', note: '支持兼容配置' },
    ],
    windowsSupport: '订阅格式兼容（Clash Verge Rev / v2rayN / FlClash）',
    macosSupport: '订阅格式兼容（Clash Verge Rev / Mihomo / FlClash）',
    iosSupport: '订阅格式兼容（Shadowrocket）',
    androidSupport: '订阅格式兼容（FlClash / v2rayNG）',
    deviceLimit: '支持手机、平板与桌面全平台接入（具体并发数以官网为准）',
    aiCompatibility: '支持移动端及桌面端 AI 工具连接',
    streamingCompatibility: '支持移动端高清流媒体播放',
    afterSalesNote: '通过官网控制台工单系统获取支持。',
    features: [
      'IEPL 智能选路专线，覆盖 100+ 主流地区节点',
      '针对蜂窝移动网络与 Wi-Fi 切换场景进行连接衔接优化',
    ],
    pros: ['官方入口连通正常（HTTP 200）', '移动端使用体验友好，切换网络不易卡死'],
    cons: ['冷门地区覆盖有限，具体套餐档位与流量配额需登录官网面板确认'],
    scenarios: ['日常网络使用', 'iPhone 订阅配置', '多设备网络连接'],
    detailedSections: buildSectionsB({
      name: '神行加速',
      domain: 'fugui0077.shenxingaff.com',
      gateway: '线路检测',
      line: 'IEPL 智能选路专线',
      intro2:
        '神行加速侧重移动办公与手机端日常使用体验，采用 IEPL 智能选路优化，在蜂窝网络与 Wi-Fi 切换场景下保持较顺畅的连接恢复能力。',
      plansText:
        '公开参考资料显示神行加速 IEPL 智能选路档月付参考价为 ¥23/月起，具体不同流量梯度的实时报价请在官网登录后确认。',
      trafficRule:
        '未在未登录页披露具体流量额度与节点倍率，请在官网控制台下单前核对当月流量与倍率规则。',
      regionsText:
        '公开资料标注覆盖 100+ 节点，聚焦香港、日本、新加坡、美国等主力热门区域。',
      protocolsText:
        '采用 Shadowsocks 与 Trojan 协议，在 iOS Shadowrocket 与 Android FlClash 上均可轻量运行。',
      deviceText:
        '支持手机、平板与桌面端全平台接入，Android 用户建议同步将客户端加入系统电池优化白名单。',
      scenariosText:
        '适合通勤移动办公、iPhone/Android 日常社交与 AI 工具使用。',
      choiceText:
        '建议先在官网控制台核对月付档位流量配额，购买后导入 Shadowrocket 或 FlClash 实测户外移动网络切换表现。',
      limitsText:
        '小众冷门国家节点较少，若需特定冷门地区 IP 请先查看官网实时节点表。',
      checklistText:
        '付款前请核对：1. 实时套餐流量配额；2. 节点倍率；3. 同时在线设备数量上限。',
      sourceNote:
        '官方入口核验来源：fugui0077.shenxingaff.com（2026-12-12 实测 HTTP 200）；参考资料整理自公开行业渠道，实际以官网控制台为准。',
    }),
    faqs: makeFaqsB('神行加速', [
      {
        question: '神行加速为什么适合手机端用户？',
        answer: '公开资料显示其采用 IEPL 智能选路并对蜂窝移动网络与 Wi-Fi 切换场景做了衔接优化，适合经常外出通勤的手机和平板用户。',
      },
      {
        question: '神行加速起步月付参考价是多少？',
        answer: '公开参考资料标注其 IEPL 智能选路档为 ¥23/月起，实时定价与流量以官网控制台为准。',
      },
      {
        question: '神行加速在 Android 上怎么防止后台断连？',
        answer: '建议安装 FlClash 或 Clash Meta 系客户端后，在手机系统「电池优化」中设为不限制并锁定后台任务。',
      },
      {
        question: '神行加速支持电脑端 Clash Verge Rev 吗？',
        answer: '支持，同样提供标准订阅链接，可直接导入 Windows 与 macOS 的 Clash Verge Rev 使用。',
      },
    ]),
    verificationSource: '官网线路检测入口实测（2026-12-12）+ 公开品牌资料整合',
    lastVerifiedAt: '2026-12-12',
  },
];
