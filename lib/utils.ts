import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function isObjectIdString(value?: string | null): boolean {
  return Boolean(value && /^[0-9a-fA-F]{24}$/.test(value.trim()));
}

export function slugifyText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/alaram/g, 'alarm')
    .replace(/[^\w\s-]+/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function normalizeKeywordsInput(raw?: string | string[] | null): string[] {
  const items = Array.isArray(raw)
    ? raw
    : typeof raw === 'string'
      ? raw.split(',')
      : [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of items) {
    const trimmed = typeof item === 'string' ? item.trim() : '';
    if (!trimmed) continue;
    const lower = trimmed.toLowerCase();
    if (!seen.has(lower)) {
      seen.add(lower);
      result.push(trimmed);
    }
  }
  return result;
}

export function getProductSlug(product?: {
  _id?: any;
  slug?: string | null;
  title?: string | null;
  brandName?: string | null;
  brand?: { name?: string | null } | null;
  modelNumber?: string | null;
} | null): string {
  if (!product) return '';
  if (product.slug && product.slug.trim() && !isObjectIdString(product.slug)) {
    const clean = slugifyText(product.slug);
    if (clean) return clean;
  }
  const title = (product.title || '').trim();
  const brand = (product.brandName || product.brand?.name || '').trim();
  const model = (product.modelNumber || '').trim();
  const parts: string[] = [];
  if (brand && !title.toLowerCase().includes(brand.toLowerCase())) {
    parts.push(brand);
  }
  if (title) {
    parts.push(title);
  }
  if (model && !title.toLowerCase().includes(model.toLowerCase())) {
    parts.push(model);
  }
  const computed = slugifyText(parts.join(' '));
  return computed || (product._id ? String(product._id) : '');
}

export function getCategorySlug(category?: {
  _id?: any;
  slug?: string | null;
  name?: string | null;
} | null): string {
  if (!category) return '';
  if (category.slug && category.slug.trim() && !isObjectIdString(category.slug)) {
    const clean = slugifyText(category.slug);
    if (clean) return clean;
  }
  const fromName = slugifyText(category.name || '');
  return fromName || (category._id ? String(category._id) : '');
}

export function getBlogSlug(blog?: {
  _id?: any;
  slug?: string | null;
  title?: string | null;
} | null): string {
  if (!blog) return '';
  if (blog.slug && blog.slug.trim() && !isObjectIdString(blog.slug)) {
    const clean = slugifyText(blog.slug);
    if (clean) return clean;
  }
  const fromTitle = slugifyText(blog.title || '');
  return fromTitle || (blog._id ? String(blog._id) : '');
}

const BRAND_SLUG_OVERRIDES: Record<string, string> = {
  'schinder electric': 'schneider-electric',
  'schinder-electric': 'schneider-electric',
  'schneider': 'schneider-electric',
  'mitsubishi eletric': 'mitsubishi-electric',
  'mitsubishi-eletric': 'mitsubishi-electric',
  'mitsubishi': 'mitsubishi-electric',
  'rolls marine': 'rolls-royce',
  'rolls royce': 'rolls-royce',
  'consilium salwico': 'consilium',
  'littelfuse selco': 'selco',
  'nor control': 'norcontrol',
  'hyundai nor control': 'norcontrol',
  'hyundai-nor-control': 'norcontrol',
  'se-corp': 'secorp',
  'se corp': 'secorp',
  'sf-control': 'sfcontrol',
  'sf control': 'sfcontrol',
  'schaller': 'schaller-automation',
  'schaller / dr. kuhn': 'schaller-automation',
  'schaller dr. kuhn': 'schaller-automation',
  'schaller dr kuhn': 'schaller-automation',
  'schaller-dr-kuhn': 'schaller-automation',
  'emerson rosemount': 'rosemount',
};

const BRAND_DISPLAY_OVERRIDES: Record<string, string> = {
  'abb': 'ABB',
  'avk': 'AVK',
  'jrc': 'JRC',
  'smc': 'SMC',
  'kinax': 'KINAX',
  'selco': 'SELCO',
  'sfcontrol': 'SF-Control',
  'sf control': 'SF-Control',
  'secorp': 'SE-CORP',
  'se corp': 'SE-CORP',
  'stx engine': 'STX Engine',
  'schinder electric': 'Schneider Electric',
  'schneider electric': 'Schneider Electric',
  'mitsubishi eletric': 'Mitsubishi Electric',
  'mitsubishi electric': 'Mitsubishi Electric',
  'rolls royce': 'Rolls-Royce',
  'rolls-royce': 'Rolls-Royce',
  'alfa laval': 'Alfa Laval',
  'leroy somer': 'Leroy-Somer',
  'leroy-somer': 'Leroy-Somer',
  'vaf instruments': 'VAF Instruments',
  'takuyo riken': 'Takuyo Riken',
  'h scientific': 'H Scientific',
  'nor control': 'Norcontrol',
  'hyundai nor control': 'Hyundai Nor Control',
};

export function brandToSlug(name: string): string {
  const cleaned = name.trim().toLowerCase();
  if (BRAND_SLUG_OVERRIDES[cleaned]) {
    return BRAND_SLUG_OVERRIDES[cleaned];
  }
  return cleaned
    .replace(/[^\w\s-]+/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function formatBrandDisplayName(rawName: string): string {
  const normalized = decodeURIComponent(rawName)
    .trim()
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .toLowerCase();
  if (BRAND_DISPLAY_OVERRIDES[normalized]) {
    return BRAND_DISPLAY_OVERRIDES[normalized];
  }
  return normalized.replace(/\b\w/g, (l) => l.toUpperCase());
}
