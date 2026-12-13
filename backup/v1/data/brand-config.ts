export interface BrandPlan {
  name: string;
  monthlyPrice?: number;
  quarterlyPrice?: number;
  halfYearlyPrice?: number;
  annualPrice?: number;
  oneTimePrice?: number;
  monthlyTraffic?: string;
  oneTimeTraffic?: string;
  multiplier?: string;
}

export interface BrandFaq {
  question: string;
  answer: string;
}

export interface BrandProfile {
  order: number;
  slug: string;
  name: string;
  isFeatured: boolean;
  logo: string;
  summary: string;
  detailedIntro?: string[];
  positioning: string;
  officialUrl: string;
  originalInputUrl?: string;
  gatewayTitle?: string;
  plans: BrandPlan[];
  regions?: string[];
  lineArchitecture?: string;
  protocols?: string[];
  clientCompatibility: string[];
  windowsSupport?: string;
  macosSupport?: string;
  iosSupport?: string;
  androidSupport?: string;
  deviceLimit?: string;
  aiCompatibility?: string;
  streamingCompatibility?: string;
  supportChannel?: string;
  refundPolicy?: string;
  features: string[];
  pros: string[];
  cons: string[];
  scenarios: string[];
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
