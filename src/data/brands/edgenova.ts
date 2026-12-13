import type { BrandProfile } from '../brand-config';

export const EDGENOVA_BRAND: BrandProfile = {
  order: 1,
  slug: 'bianyuan-jiedian',
  name: '边缘节点',
  isFeatured: true,
  logo: '/images/brands/bianyuanjiedian.webp',
  cardSummary:
    '边缘节点（edgenova）采用全线 IPLC 专线架构，覆盖 200+ 全球节点，全节点统一 1.0x 流量倍率且不限同时在线设备数。提供标准月付、限时年付与 100GB 永久不限时一次性包，兼容 Clash Verge Rev、Shadowrocket 与 sing-box，适合跨境办公、AI 工具及流媒体使用。',
  detailSummary:
    '边缘节点（edgenova）是梯子优选唯一重点商业展示品牌，定位为中高端全线 IPLC 专线机场服务。其底层通过国内 BGP 多线入口聚合电信、联通、移动三网流量后经跨境内网专线转发至海外落地机房，公开参考资料标注覆盖全球 200+ 节点，全节点维持 1.0x 流量倍率且不限制同时在线设备数。套餐体系同时覆盖 ¥22/月标准月付（120GB/月）、¥98/年限时年付（45GB/月）以及 ¥100 永久不限时 100GB 一次性流量包，兼顾新用户低风险月付试错、长期轻量日常使用与低频应急备用需求。在客户端生态方面，边缘节点采用标准订阅输出格式，可直接在 Clash Verge Rev、Mihomo、Shadowrocket、v2rayN、FlClash 与 sing-box 中导入使用，并支持 ChatGPT、Gemini 等 AI 工具及主流高清流媒体平台。',
  positioning: '全线 IPLC 专线 · 1.0x 倍率 · 不限设备数 · 唯一重点展示品牌',
  officialUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
  officialDomain: 'cristyc.edgenovaaff.cc',
  gatewayTitle: 'edgenova 线路检测',
  supportEntry: '登录边缘节点官网控制台后通过「工单系统」或页面在线客服提交咨询',
  plans: [
    {
      name: '极界·标准套餐',
      monthlyPrice: 22,
      monthlyTraffic: '120GB / 月',
      validity: '30 天周期重置',
      multiplier: '1.0x',
    },
    {
      name: '限时年付',
      annualPrice: 98,
      monthlyTraffic: '45GB / 月',
      validity: '365 天（按月重置流量）',
      multiplier: '1.0x',
    },
    {
      name: '永久不限时 100G',
      oneTimePrice: 100,
      oneTimeTraffic: '100GB（一次性）',
      validity: '用完为止，不按月清零',
      multiplier: '1.0x',
    },
  ],
  trafficValidity: '周期套餐按月重置；永久不限时 100G 流量包无时间限制，用完即止',
  expiryRule: '月付/年付套餐到期后若未续费，剩余周期流量停止使用并需续费后恢复订阅',
  trafficResetRule: '周期套餐支持按结算日或月度周期自动重置，并支持在控制台手动重置流量（以官网实时规则为准）',
  upgradeRule: '支持在官网控制台「购买订阅」页升级或变更套餐档位，具体折算规则以结算页提示为准',
  refundPolicy: '虚拟网络订阅商品一旦生成订阅链接通常不支持无理由退款，建议首次接入优先选择月付档位验证体验',
  regions: ['香港', '日本', '新加坡', '台湾', '美国', '英国', '德国', '韩国', '全球 200+ 节点'],
  nodeCoverageNote: '公开参考资料标注全球 200+ 节点，覆盖亚太核心地区与欧美主流节点；使用 AI 工具建议避开香港节点，优先选用日本、新加坡或美国落地。',
  lineArchitecture: '全线 IPLC 专线（国内 BGP 多线入口 + 跨境内网专线传输）',
  lineTags: ['IPLC 专线', 'BGP 入口', '1.0x 倍率', '不限设备数'],
  protocols: ['V2Ray (VMess)', 'Trojan', 'Shadowsocks'],
  clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash', 'sing-box'],
  clientSupportMatrix: [
    { client: 'Clash Verge Rev', status: '订阅格式兼容', note: '支持标准 Clash/Mihomo 订阅导入与规则分流' },
    { client: 'Mihomo', status: '订阅格式兼容', note: '原生兼容标准 YAML 订阅与规则集' },
    { client: 'Shadowrocket', status: '订阅格式兼容', note: 'iOS 端添加 Subscribe 类型即可同步全部节点' },
    { client: 'v2rayN', status: '订阅格式兼容', note: 'Windows 端支持通用订阅及 Mihomo/sing-box 内核导入' },
    { client: 'FlClash', status: '订阅格式兼容', note: '跨平台 Flutter 客户端可直接通过 URL 导入' },
    { client: 'sing-box', status: '订阅格式兼容', note: '支持转换或官方提供的兼容订阅格式导入' },
  ],
  windowsSupport: '订阅格式兼容（Clash Verge Rev / v2rayN / FlClash）',
  macosSupport: '订阅格式兼容（Clash Verge Rev / Mihomo / FlClash）',
  iosSupport: '订阅格式兼容（Shadowrocket / sing-box）',
  androidSupport: '订阅格式兼容（FlClash / Clash Meta 系 / v2rayNG）',
  deviceLimit: '不限同时在线设备数（公开参考资料标注不限设备，具体以官网公告为准）',
  aiCompatibility: '支持 ChatGPT、Claude、Gemini 等主流 AI 工具（使用 AI 建议优先选择日本、新加坡或美国节点，避开香港地区）',
  streamingCompatibility: '支持 Netflix、Disney+、YouTube 4K 等主流流媒体平台解锁',
  afterSalesNote: '注册登录后可在官网控制台提交工单获取节点维护公告与账单支持，不建议在第三方非官方渠道购买拼车账号。',
  features: [
    '全线 IPLC 专线架构，公开资料标注覆盖全球 200+ 节点，晚高峰不限速',
    '全节点统一 1.0x 流量倍率，实际扣除流量与真实传输量 1:1 对应，不限同时在线设备数',
    '同时提供 ¥22/月标准月付（120GB）、¥98/年限时年付（45GB/月）与 ¥100 永久不限时 100G 一次性包',
  ],
  pros: [
    '官网线路检测入口响应稳定（2026-12-12 实测返回 HTTP 200，标题为 edgenova 线路检测）',
    '全节点 1.0x 流量倍率透明计费，避免新手误用高倍率节点导致流量提前耗尽',
    '不限制同时在线设备数，电脑、手机、平板可共用同一账号订阅，分摊成本更低',
    '兼顾月付试错、轻量年付以及永久不限时一次性备用包三种使用模式',
  ],
  cons: [
    '部分 AI 工具（如 ChatGPT/Gemini）受服务商地区政策限制，使用时需手动避开香港节点',
    '未登录态下的线路检测页不直接展示实时促销与最新工单公告，需注册登录后在控制台核对',
  ],
  scenarios: ['日常网络使用', '跨境办公', 'AI 工具使用', '流媒体使用', '多设备网络连接'],
  detailedSections: [
    {
      title: '1. 品牌介绍与来源背景',
      paragraphs: [
        '边缘节点（官网线路检测页标识为 edgenova）是梯子优选重点收录与展示的机场网络服务品牌。在众多主打低价直连或复杂倍率计费的同类服务中，边缘节点将核心卖点聚焦于“全线 IPLC 专线 + 全节点 1.0x 倍率 + 不限同时在线设备数”，旨在降低用户选型时的计算负担与多终端使用门槛。',
        '经梯子优选于 2026-12-12 对用户提供的官方注册入口进行实地访问验证，该入口返回 HTTP 200 正常响应，自动调度可用访问面板域名，避免了单域名受干扰导致无法登录的问题。所有关于边缘节点的套餐、协议与线路信息，均严格区分“官网入口实测事实”与“公开参考资料”，绝不虚构未经过证实的测速得分。',
      ],
    },
    {
      title: '2. 品牌服务定位',
      paragraphs: [
        '边缘节点的服务定位兼顾了三类典型中文用户群体：第一类是需要稳定访问境外学术资料、海外开发文档及 ChatGPT/Gemini 等 AI 工具的职场与科研人员；第二类是拥有 Windows 笔记本、MacBook、iPhone 和 Android 多台终端且不希望被“限制 2–3 台设备”束缚的多设备用户；第三类是需要一条长期可靠的“永久不限时流量包”作为备用梯子的低频刚需用户。',
      ],
    },
    {
      title: '3. 线路架构解析',
      paragraphs: [
        '根据公开技术资料整理，边缘节点采用全线 IPLC（International Private Leased Circuit，国际私用出租线路）专线架构。与普通单线公网直连服务器不同，IPLC 专线在跨境段不经过拥堵的公网国际出口骨干路由，而是通过国内 BGP 多线入口聚合电信、联通、移动三网流量后，经由专用跨境通道直达香港、日本、新加坡、美国等海外落地机房。',
        '这种架构的核心价值在于提升每晚 20:00 至 23:30 晚高峰期间的连接稳定性，减少突发丢包与重传导致的网页加载转圈。需要客观指出的是，任何物理专线仍可能受到本地最后一公里宽带波动或上游机房例行维护的影响，因此实际使用感受仍建议通过月付周期在本地网络环境下实测确认。',
      ],
    },
    {
      title: '4. 套餐价格与周期结构',
      paragraphs: [
        '梯子优选严格遵循「月付 → 季付 → 半年付 → 年付 → 一次性」同口径比较规范。边缘节点公开参考资料显示其核心套餐结构包含三类代表性方案：极界·标准套餐月付 ¥22（每月 120GB 流量，1.0x 倍率）、限时年付 ¥98（每月 45GB 流量，折合极低入门年付门槛，1.0x 倍率）以及永久不限时 100G 一次性套餐 ¥100（100GB 总流量用完为止，1.0x 倍率）。',
        '注意：上述价格来自公开参考资料整理，机场服务商可能随时调整限时档位或促销规则，请在注册并登录边缘节点官方控制台后，以「购买订阅」页面实时显示的价格为准。',
      ],
    },
    {
      title: '5. 流量规则与倍率机制',
      paragraphs: [
        '流量倍率是许多用户在选购机场时最容易忽略的隐性成本。部分机场虽然标称每月 200GB 流量，但将热门的香港、新加坡专线节点设置为 2.0x 甚至 3.0x 倍率，实际可用有效流量往往只有标称值的一半甚至三分之一。',
        '边缘节点公开资料标注全节点统一采用 1.0x 流量倍率，这意味着你在客户端传输 1GB 数据，套餐余额就只扣除 1GB，计费逻辑直观透明。同时周期套餐支持按月自动重置，并支持在控制台内按需手动重置流量，适合偶尔遇到大流量下载任务后快速恢复额度的场景。',
      ],
    },
    {
      title: '6. 节点地区与覆盖范围',
      paragraphs: [
        '公开资料标注边缘节点在全球范围部署了 200+ 节点，主力覆盖香港、台湾、日本、新加坡、韩国等亚太低延迟地区，以及美国、英国、德国等欧美核心区域。对于国内用户而言，香港与日本节点适合日常网页检索与低延迟交互，而美国、新加坡与日本节点则更适合作为 OpenAI ChatGPT、Google Gemini 与 Claude 等 AI 工具的落地出口。',
      ],
    },
    {
      title: '7. 代理协议与传输特征',
      paragraphs: [
        '边缘节点采用 V2Ray（VMess）、Trojan 与 Shadowsocks 等行业成熟代理协议组合。Trojan 协议将代理流量封装在标准 HTTPS TLS 443 握手之中，特征贴近正常加密网页访问；Shadowsocks 在 IPLC 内网专线环境下加解密开销极低，能充分发挥硬件吞吐性能。',
      ],
    },
    {
      title: '8. 客户端兼容矩阵',
      paragraphs: [
        '边缘节点不强制用户安装闭源私有客户端，而是采用标准通用订阅格式输出节点配置。以下主流开源及商业客户端均处于「订阅格式兼容」状态：桌面端 Clash Verge Rev、Mihomo（原 Clash Meta）、v2rayN、FlClash，以及移动端 Shadowrocket（小火箭）与全平台 sing-box。',
        '如果官方控制台后续上线了专属一键导入按钮或特定客户端适配公告，请以官网文档说明为准。',
      ],
    },
    {
      title: '9. 多平台设备支持说明',
      paragraphs: [
        '在设备支持方面，Windows 用户推荐使用 Clash Verge Rev 或 v2rayN；macOS（含 Apple Silicon M1–M4 芯片）用户推荐原生 ARM64 版本的 Clash Verge Rev 或 FlClash；iPhone / iPad 用户需使用外区 Apple ID 下载正版 Shadowrocket；Android 用户可选用 FlClash 或 Clash Meta 系客户端。由于公开资料标注边缘节点不限同时在线设备数，用户可在手机、主力笔记本与备用平板上同时保持在线状态。',
      ],
    },
    {
      title: '10. 典型使用场景建议',
      paragraphs: [
        '1. 跨境办公与开发：建议在 Clash Verge Rev 中开启 TUN 模式，使 Git、npm、Docker 及终端命令行工具稳定走代理通道，并搭配香港或日本节点降低交互延迟。',
        '2. AI 工具（ChatGPT / Gemini）：由于部分 AI 平台限制香港 IP 访问，建议在客户端分流规则中将 OpenAI 与 Google AI 域名组指向日本、新加坡或美国节点。',
        '3. 4K 流媒体与日常浏览：保持客户端处于「规则（Rule）」模式，确保国内音视频与网银直连不消耗套餐流量，海外流媒体自动切换对应解锁节点。',
      ],
    },
    {
      title: '11. 套餐选择决策说明',
      paragraphs: [
        '初次接触边缘节点的用户，建议优先选择 ¥22/月的「极界·标准套餐」进行为期一个月的完整晚高峰验证。每月 120GB 的 1.0x 流量足以覆盖每天数小时的文档检索、AI 问答与适度高清视频需求。',
        '如果已经验证本地电信/联通/移动宽带连接稳定，且每月流量消耗控制在 45GB 以内，可以考虑 ¥98/年的限时年付方案进一步降低年度支出；如果已有其他主力线路，仅需一条不按月清零的应急备用通道，¥100 的永久不限时 100G 流量包则是理想补充。',
      ],
    },
    {
      title: '12. 服务限制与客观局限',
      paragraphs: [
        '使用任何第三方机场服务均需了解其客观边界：第一，禁止将个人订阅链接分享至公共论坛或多人拼车，异常并发与滥用可能触发官网风控封禁；第二，使用 AI 服务时需主动避开香港地区节点；第三，虚拟订阅商品一经生成链接即可读取全部节点配置，因此通常不支持无理由退款。',
      ],
    },
    {
      title: '13. 购买前 6 项核对清单',
      paragraphs: [
        '在边缘节点官网控制台点击付款前，请依次确认：1. 是否通过梯子优选核验的官方线路检测入口进入；2. 所选套餐是按月重置还是永久不限时；3. 结算页显示的最新价格与流量额度是否符合预期；4. 本地设备是否已安装好 Clash Verge Rev 或 Shadowrocket；5. 确认账单周期与手动重置流量规则；6. 了解虚拟商品退款政策。',
      ],
    },
    {
      title: '14. 边缘节点常见问题（FAQ）',
      paragraphs: [
        '以下汇总了用户在注册、购买与日常配置边缘节点过程中最常遇到的 10 个核心问题，涵盖官网入口、套餐计费、AI 节点选择、客户端导入与故障排查。',
      ],
    },
    {
      title: '15. 品牌资料来源及更新日期',
      paragraphs: [
        '官方入口核验来源：边缘节点官方注册入口（cristyc.edgenovaaff.cc），最近核验日期为 2026-12-12（实测返回 HTTP 200，页面标题 edgenova 线路检测）。套餐、协议与设备策略参考公开行业资料整理，实际结算请始终以边缘节点官网控制台实时页面为准。',
      ],
    },
  ],
  faqs: [
    {
      question: '边缘节点官网注册入口如何打开？',
      answer: '点击本页「访问边缘节点官网注册入口」按钮即可进入 edgenova 线路检测页，系统会自动调度当前可用的访问域名并跳转至注册页面。',
    },
    {
      question: '边缘节点的流量倍率真的是 1.0x 吗？',
      answer: '公开参考资料标注边缘节点全节点均为 1.0x 流量倍率，下载 1GB 只扣除 1GB 流量；购买后仍建议在官网节点列表或客户端分组名称中再次核对。',
    },
    {
      question: '边缘节点限制同时在线设备数量吗？',
      answer: '公开资料标注其不限同时在线设备数，适合个人手机、电脑、平板多端同时在线，但严禁将订阅链接公开分享或转卖给他人使用。',
    },
    {
      question: '初次购买边缘节点选哪个套餐最稳妥？',
      answer: '建议从 ¥22/月（120GB）的极界·标准套餐开始试错，实测本地宽带晚高峰表现满意后，再考虑 ¥98 限时年付或 ¥100 永久不限时 100G 流量包。',
    },
    {
      question: '边缘节点的 100G 永久不限时流量包会过期吗？',
      answer: '永久不限时流量包不按月清零，100GB 流量用完为止，非常适合作为低频查阅资料或主力机场维护时的应急备用方案。',
    },
    {
      question: '使用边缘节点访问 ChatGPT 或 Gemini 应该选哪个地区？',
      answer: '由于香港地区不在 OpenAI 与部分 AI 平台服务支持范围内，使用 AI 工具时建议在客户端切换至日本、新加坡或美国节点。',
    },
    {
      question: 'Windows 和 Mac 电脑用什么软件导入边缘节点订阅？',
      answer: 'Windows 和 macOS 均推荐安装开源的 Clash Verge Rev（内置 Mihomo 内核），复制官网订阅链接粘贴导入后开启系统代理即可。',
    },
    {
      question: 'iPhone 如何使用边缘节点？',
      answer: '需使用非中国大陆区 Apple ID 在 App Store 下载 Shadowrocket（小火箭），添加 Subscribe 类型订阅并把全局路由设为「配置」即可实现智能分流。',
    },
    {
      question: '为什么节点延迟测试显示超时或打不开网页？',
      answer: '请先检查电脑/手机系统时间是否与网络时间同步（误差需小于 90 秒），再确认套餐未过期并点击「更新订阅」拉取最新节点配置。',
    },
    {
      question: '边缘节点支持退款吗？',
      answer: '虚拟订阅商品开通后即可获取节点与流量，通常不支持无理由退款。因此下单前请务必先核对套餐说明并优先选择月付起步。',
    },
  ],
  verificationSource: '官网线路检测入口实测（2026-12-12）+ 公开品牌资料交叉核对',
  lastVerifiedAt: '2026-12-12',
};
