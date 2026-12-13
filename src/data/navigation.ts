export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const MAIN_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '选购路线',
    href: '/buying-route/',
    children: [
      { label: '首次购买决策路线', href: '/buying-route/', desc: '月付试错、预算判断与用量估算流程' },
      { label: '2026–2027 梯子推荐', href: '/tizi/2026/', desc: '年度核心选型标准与长期规划' },
      { label: '稳定与高性价比判断', href: '/tizi/value/', desc: '有效流量成本与倍率计算逻辑' },
      { label: '选购前核对清单', href: '/tizi/guide/', desc: '付款前必查条款与设备数确认' },
    ],
  },
  {
    label: '品牌档案',
    href: '/airports/',
    children: [
      { label: '12 家品牌总目录', href: '/airports/', desc: '官方 Logo、来源记录与档案总览' },
      { label: '边缘节点品牌档案', href: '/airports/bianyuan-jiedian/', desc: '唯一重点展示品牌完整资料' },
      { label: '品牌横向对比', href: '/compare/', desc: '多品牌参数、协议与设备支持对照' },
    ],
  },
  {
    label: '套餐账本',
    href: '/plans/',
    children: [
      { label: '全周期套餐账本', href: '/plans/', desc: '月付 → 季付 → 半年付 → 年付 → 一次性' },
      { label: '流量成本对照工具', href: '/compare/', desc: '按有效流量与倍率核算单 GB 成本' },
    ],
  },
  {
    label: '线路图鉴',
    href: '/lines/',
    children: [
      { label: 'IPLC / IEPL / BGP 解析', href: '/lines/', desc: '线路架构标签、地区覆盖与协议兼容' },
      { label: '协议与传输特征', href: '/knowledge/protocol/', desc: 'VLESS / Trojan / Shadowsocks / Hysteria2' },
    ],
  },
  {
    label: '设备适配',
    href: '/devices/',
    children: [
      { label: '四端设备兼容矩阵', href: '/devices/', desc: 'Windows / macOS / iOS / Android 适配清单' },
      { label: '客户端配置专题', href: '/clients/', desc: 'Clash Verge Rev / Shadowrocket / sing-box' },
    ],
  },
  { label: '订阅管理', href: '/subscriptions/' },
  { label: '问题诊断', href: '/diagnostics/' },
  {
    label: '原创文章',
    href: '/articles/',
    children: [
      { label: '全部原创文章与指南', href: '/articles/', desc: '80 篇深度指南、长尾实操与专题索引' },
      { label: '2026–2027 梯子推荐指南', href: '/articles/new-01-2026-2027-tizi-complete-guide/', desc: '核心选购标准与品牌核验方法' },
      { label: '梯子选购决策完整指南', href: '/articles/pillar-01-buying-decision-guide/', desc: '预算、周期与设备需求拆解' },
      { label: '12 家品牌资料核验索引', href: '/articles/pillar-02-12-brands-verification-index/', desc: '官方入口、倍率与套餐核验总览' },
    ],
  },
  { label: '资料更新', href: '/updates/' },
];

export const FOOTER_COLUMNS = {
  brand: {
    name: '梯子优选',
    description:
      '梯子优选（tizipick.blog）是专注于 2026–2027 梯子推荐的品牌资料中心、套餐信息数据库与选购决策门户。坚持真实核验原则，不虚构未公开的测速排名与服务承诺。',
  },
  coreNav: [
    { label: '选购路线与决策工具', href: '/buying-route/' },
    { label: '12 家品牌档案总目录', href: '/airports/' },
    { label: '边缘节点重点档案', href: '/airports/bianyuan-jiedian/' },
    { label: '套餐账本（全周期对比）', href: '/plans/' },
    { label: '线路图鉴与协议识别', href: '/lines/' },
  ],
  knowledgeNav: [
    { label: '设备适配兼容矩阵', href: '/devices/' },
    { label: '订阅管理与安全规范', href: '/subscriptions/' },
    { label: '问题诊断中心', href: '/diagnostics/' },
    { label: '原创深度文章库', href: '/articles/' },
    { label: '资料更新与 FAQ', href: '/updates/' },
  ],
};

export const FOOTER_LEGAL_LINKS = [
  { label: '关于我们', href: '/about/' },
  { label: '常见问题 FAQ', href: '/faq/' },
  { label: '隐私政策', href: '/privacy/' },
  { label: '服务条款', href: '/terms/' },
  { label: '免责声明', href: '/disclaimer/' },
  { label: '内容纠错', href: '/corrections/' },
  { label: '资料更新', href: '/changelog/' },
  { label: 'Sitemap', href: '/sitemap/' },
];
