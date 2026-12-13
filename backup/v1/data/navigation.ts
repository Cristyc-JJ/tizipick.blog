export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const MAIN_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '梯子推荐',
    href: '/tizi/',
    children: [
      { label: '2026 梯子推荐', href: '/tizi/2026/', desc: '2026 年度核心梯子选购与配置建议' },
      { label: '2027 梯子推荐', href: '/tizi/2027/', desc: '2027 前瞻选型与长期稳定标准' },
      { label: '稳定梯子推荐', href: '/tizi/stable/', desc: '晚高峰稳定性与线路架构判断' },
      { label: '便宜梯子推荐', href: '/tizi/cheap/', desc: '低预算入门与按需流量选择' },
      { label: '高性价比梯子', href: '/tizi/value/', desc: '有效流量成本与倍率综合评估' },
      { label: '梯子选购指南', href: '/tizi/guide/', desc: '新手购买前必查清单与避坑方法' },
    ],
  },
  {
    label: '机场品牌库',
    href: '/airports/',
    children: [
      { label: '12 家品牌数据库', href: '/airports/', desc: '统一档案结构与官方注册入口' },
      { label: '机场推荐专题', href: '/airports/recommend/', desc: '按使用场景与需求筛选机场服务' },
      { label: '边缘节点品牌档案', href: '/airports/bianyuan-jiedian/', desc: '重点商业展示品牌完整介绍与教程' },
    ],
  },
  {
    label: '套餐价格',
    href: '/plans/',
    children: [
      { label: '套餐价格中心', href: '/plans/', desc: '严格按月付→季付→半年付→年付→一次性排序' },
      { label: '品牌横向对比', href: '/compare/', desc: '多品牌参数、设备与支持情况对比' },
    ],
  },
  { label: '品牌评测', href: '/reviews/' },
  {
    label: '客户端教程',
    href: '/clients/',
    children: [
      { label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/', desc: '桌面端主流 Mihomo 内核客户端' },
      { label: 'Mihomo', href: '/clients/mihomo/', desc: '新一代 Clash Meta 内核机制与配置' },
      { label: 'Shadowrocket', href: '/clients/shadowrocket/', desc: 'iOS / iPadOS 小火箭订阅与分流' },
      { label: 'v2rayN', href: '/clients/v2rayn/', desc: 'Windows 经典多内核代理工具' },
      { label: 'FlClash', href: '/clients/flclash/', desc: '跨平台 Flutter 界面轻量客户端' },
      { label: 'sing-box', href: '/clients/sing-box/', desc: '高性能通用代理平台与规则集' },
    ],
  },
  {
    label: '网络知识',
    href: '/knowledge/',
    children: [
      { label: '代理协议百科', href: '/knowledge/protocol/', desc: 'SSR / SS / VLESS / REALITY / Trojan / Hysteria2' },
      { label: '网络线路技术', href: '/knowledge/network/', desc: 'IEPL / IPLC / CN2 GIA / BGP 与延迟丢包' },
      { label: '订阅与配置机制', href: '/knowledge/subscribe/', desc: '流量倍率、DNS、TUN 模式与分流规则' },
      { label: '使用场景指南', href: '/knowledge/scenarios/', desc: '跨境办公、AI 工具、流媒体与多平台' },
      { label: '全部原创文章', href: '/articles/', desc: '25+ 篇深度网络技术与选购指南' },
    ],
  },
  { label: '故障排查', href: '/troubleshooting/' },
  { label: 'FAQ', href: '/faq/' },
];

export const FOOTER_COLUMNS = {
  brand: {
    name: '梯子优选',
    description:
      '梯子优选专注于 2026–2027 梯子推荐、机场品牌资料整理、套餐价格对比、线路技术解析与客户端使用教程。坚持真实核验原则，不虚构未确认的套餐价格与测速数据。',
  },
  coreNav: [
    { label: '梯子推荐专题', href: '/tizi/' },
    { label: '机场品牌数据库（12 家）', href: '/airports/' },
    { label: '边缘节点品牌详情', href: '/airports/bianyuan-jiedian/' },
    { label: '套餐价格比较中心', href: '/plans/' },
    { label: '品牌横向对比工具', href: '/compare/' },
  ],
  knowledgeNav: [
    { label: '客户端使用教程', href: '/clients/' },
    { label: '网络技术知识库', href: '/knowledge/' },
    { label: '常见故障排查中心', href: '/troubleshooting/' },
    { label: '精选原创文章', href: '/articles/' },
    { label: 'FAQ 常见问题', href: '/faq/' },
  ],
};

export const FOOTER_LEGAL_LINKS = [
  { label: '关于我们', href: '/about/' },
  { label: '隐私政策', href: '/privacy/' },
  { label: '服务条款', href: '/terms/' },
  { label: '免责声明', href: '/disclaimer/' },
  { label: '内容纠错', href: '/corrections/' },
  { label: '更新记录', href: '/changelog/' },
  { label: 'Sitemap', href: '/sitemap/' },
];
