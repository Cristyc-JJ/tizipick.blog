export interface BrandPlan {
  name: string;
  monthlyPrice?: number;
  quarterlyPrice?: number;
  halfYearlyPrice?: number;
  annualPrice?: number;
  oneTimePrice?: number;
  monthlyTraffic?: string;
  oneTimeTraffic?: string;
  validity?: string;
  multiplier?: string;
}

export interface BrandFaq {
  question: string;
  answer: string;
}

export interface BrandDetailSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ClientSupportItem {
  client: string;
  status: '官方明确支持' | '订阅格式兼容' | '尚未确认';
  note: string;
}

export interface BrandProfile {
  order: number;
  slug: string;
  name: string;
  isFeatured: boolean;
  logo: string;
  cardSummary: string;
  detailSummary: string;
  positioning: string;
  officialUrl: string;
  officialDomain: string;
  originalInputUrl?: string;
  gatewayTitle: string;
  supportEntry: string;
  plans: BrandPlan[];
  trafficValidity: string;
  expiryRule: string;
  trafficResetRule: string;
  upgradeRule: string;
  refundPolicy: string;
  regions: string[];
  nodeCoverageNote: string;
  lineArchitecture: string;
  lineTags: string[];
  protocols: string[];
  clientCompatibility: string[];
  clientSupportMatrix: ClientSupportItem[];
  windowsSupport: string;
  macosSupport: string;
  iosSupport: string;
  androidSupport: string;
  deviceLimit: string;
  aiCompatibility: string;
  streamingCompatibility: string;
  afterSalesNote: string;
  features: string[];
  pros: string[];
  cons: string[];
  scenarios: string[];
  detailedSections: BrandDetailSection[];
  faqs: BrandFaq[];
  verificationSource: string;
  lastVerifiedAt: string;
}

export const BILLING_CYCLE_ORDER = [
  { key: 'monthlyPrice', label: '月付' },
  { key: 'quarterlyPrice', label: '季付' },
  { key: 'halfYearlyPrice', label: '半年付' },
  { key: 'annualPrice', label: '年付' },
  { key: 'oneTimePrice', label: '一次性' },
] as const;
