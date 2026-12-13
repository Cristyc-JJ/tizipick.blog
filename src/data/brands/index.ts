import { EDGENOVA_BRAND } from './edgenova';
import { BRANDS_GROUP_A } from './group-a';
import { BRANDS_GROUP_B } from './group-b';
import type { BrandProfile } from '../brand-config';

export const BRANDS: BrandProfile[] = [
  EDGENOVA_BRAND,
  ...BRANDS_GROUP_A,
  ...BRANDS_GROUP_B,
];

export const FEATURED_BRAND = BRANDS.find((b) => b.isFeatured) ?? BRANDS[0];

export function getBrandBySlug(slug: string): BrandProfile | undefined {
  return BRANDS.find((b) => b.slug === slug);
}
