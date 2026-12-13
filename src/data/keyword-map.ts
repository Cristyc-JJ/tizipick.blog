export interface KeywordClusterEntry {
  cluster: string;
  keyword: string;
  targetUrl: string;
}

export const KEYWORD_CLUSTERS: KeywordClusterEntry[] = [
  { cluster: '首页核心', keyword: '梯子优选 / 梯子推荐', targetUrl: '/' },
  { cluster: '梯子推荐专题', keyword: '2026 梯子推荐', targetUrl: '/tizi/2026/' },
  { cluster: '梯子推荐专题', keyword: '2027 梯子推荐', targetUrl: '/tizi/2027/' },
  { cluster: '梯子推荐专题', keyword: '稳定梯子推荐', targetUrl: '/tizi/stable/' },
  { cluster: '梯子推荐专题', keyword: '便宜梯子推荐', targetUrl: '/tizi/cheap/' },
  { cluster: '梯子推荐专题', keyword: '高性价比梯子', targetUrl: '/tizi/value/' },
  { cluster: '边缘节点专题', keyword: '边缘节点 / 评测 / 套餐 / 官网', targetUrl: '/airports/bianyuan-jiedian/' },
  { cluster: '机场品牌专题', keyword: '机场品牌大全', targetUrl: '/airports/' },
  { cluster: '套餐对比专题', keyword: '机场套餐价格 / 月付 / 年付', targetUrl: '/plans/' },
  { cluster: '客户端专题', keyword: 'Clash Verge Rev / Mihomo / Shadowrocket', targetUrl: '/clients/' },
  { cluster: '网络技术专题', keyword: 'IEPL / IPLC / CN2 GIA / BGP / Hysteria2', targetUrl: '/knowledge/' },
  { cluster: '故障排查专题', keyword: '节点连接超时 / 订阅更新失败 / DNS 异常', targetUrl: '/troubleshooting/' },
];
