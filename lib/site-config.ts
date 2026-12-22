import { getProductSlug, isObjectIdString, slugifyText } from '@/lib/utils';

const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coronamarineparts.com'
).replace(/\/$/, '');

export const SITE_URL = rawSiteUrl.replace(
  /^https?:\/\/coronamarineparts\.com$/i,
  'https://www.coronamarineparts.com'
);

export function isIndexableImageUrl(src?: string | null): boolean {
  if (!src || typeof src !== 'string') return false;
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (trimmed.toLowerCase().includes('placeholder')) return false;
  return true;
}

export function toAbsoluteImageUrl(src: string, baseUrl: string = SITE_URL): string {
  const trimmed = src.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `${baseUrl}${trimmed.startsWith('/') ? '' : '/'}${trimmed}`;
}

export function getProductRawImages(product?: {
  image?: string | null;
  images?: Array<string | null> | null;
} | null): string[] {
  if (!product) return [];
  const seen = new Set<string>();
  const raw: string[] = [];
  if (isIndexableImageUrl(product.image)) {
    const trimmed = String(product.image).trim();
    seen.add(trimmed);
    raw.push(trimmed);
  }
  if (Array.isArray(product.images)) {
    for (const img of product.images) {
      if (isIndexableImageUrl(img)) {
        const trimmed = String(img).trim();
        if (!seen.has(trimmed)) {
          seen.add(trimmed);
          raw.push(trimmed);
        }
      }
    }
  }
  return raw;
}

export function getPrimaryBrandLabel(product?: {
  brandName?: string | null;
  brand?: { name?: string | null } | null;
} | null): string {
  const raw = (product?.brandName || product?.brand?.name || '').trim();
  if (!raw) return '';
  return raw.split('/')[0].trim();
}

export function getProductAngleSlug(index: number): string {
  if (index === 0) return 'front-view';
  if (index === 1) return 'nameplate-part-number';
  if (index === 2) return 'rear-terminals';
  return `detail-view-${index + 1}`;
}

export function getProductAngleLabel(index: number): string {
  if (index === 0) return 'Front View';
  if (index === 1) return 'Nameplate & Part Number';
  if (index === 2) return 'Rear Terminals & Connectors';
  return `Inspection View ${index + 1}`;
}

function cleanProductTitleForSeo(rawTitle: string): string {
  return String(rawTitle || '')
    .replace(/\s*[|\-–]\s*(Marine Automation|Engine\s*&?\s*Machinery|Marine Spare Parts|Industrial Electronics|Fire\s*&?\s*Safety|Corona Marine Parts?).*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getProductSeoImageBase(product: {
  title?: string | null;
  slug?: string | null;
  primaryKeyword?: string | null;
  brandName?: string | null;
  brand?: { name?: string | null } | null;
  modelNumber?: string | null;
  sku?: string | null;
}): string {
  const primaryBrand = getPrimaryBrandLabel(product);
  const rawCore =
    (product.primaryKeyword || '').trim() ||
    cleanProductTitleForSeo(product.title || '') ||
    (product.slug || '').replace(/-/g, ' ');
  const modelToken = (product.modelNumber || product.sku || '').trim();

  const parts: string[] = [];
  if (primaryBrand && !rawCore.toLowerCase().includes(primaryBrand.toLowerCase())) {
    parts.push(primaryBrand);
  }
  if (rawCore) {
    parts.push(rawCore);
  }
  if (modelToken && !parts.join(' ').toLowerCase().includes(modelToken.toLowerCase())) {
    parts.push(modelToken);
  }

  let base = slugifyText(parts.join(' ')) || 'marine-spare-part';
  if (base.length > 78) {
    base = base.slice(0, 78).replace(/-[^-]*$/, '');
  }
  return base || 'marine-spare-part';
}

export function getProductImageFilename(
  product: {
    title?: string | null;
    slug?: string | null;
    primaryKeyword?: string | null;
    brandName?: string | null;
    brand?: { name?: string | null } | null;
    modelNumber?: string | null;
    sku?: string | null;
  },
  index: number
): string {
  return `${getProductSeoImageBase(product)}-${getProductAngleSlug(index)}.jpg`;
}

export function getProductSeoImageUrl(
  product: {
    _id?: any;
    title?: string | null;
    slug?: string | null;
    primaryKeyword?: string | null;
    brandName?: string | null;
    brand?: { name?: string | null } | null;
    modelNumber?: string | null;
    sku?: string | null;
    image?: string | null;
    images?: Array<string | null> | null;
  },
  index: number,
  baseUrl = ''
): string {
  const rawImages = getProductRawImages(product);
  const rawUrl = rawImages[index];
  if (!rawUrl) return '';

  const slug = getProductSlug(product as any);
  if (
    slug &&
    !isObjectIdString(slug) &&
    (rawUrl.startsWith('http://') || rawUrl.startsWith('https://'))
  ) {
    const filename = getProductImageFilename(product, index);
    return `${baseUrl}/product-images/${slug}/${filename}`;
  }

  return baseUrl ? toAbsoluteImageUrl(rawUrl, baseUrl) : rawUrl;
}

export function getProductSeoImageUrls(
  product: {
    _id?: any;
    title?: string | null;
    slug?: string | null;
    primaryKeyword?: string | null;
    brandName?: string | null;
    brand?: { name?: string | null } | null;
    modelNumber?: string | null;
    sku?: string | null;
    image?: string | null;
    images?: Array<string | null> | null;
  },
  baseUrl: string = SITE_URL
): string[] {
  const rawImages = getProductRawImages(product);
  const seen = new Set<string>();
  const urls: string[] = [];
  for (let i = 0; i < rawImages.length; i++) {
    const u = getProductSeoImageUrl(product, i, baseUrl);
    if (u && !seen.has(u)) {
      seen.add(u);
      urls.push(u);
    }
  }
  return urls;
}

export function getProductAngleAlt(
  product: {
    title?: string | null;
    imageAlt?: string | null;
    primaryKeyword?: string | null;
    brandName?: string | null;
    brand?: { name?: string | null } | null;
    modelNumber?: string | null;
    sku?: string | null;
    category?: { name?: string | null } | null;
  },
  index: number
): string {
  const primaryBrand = getPrimaryBrandLabel(product);
  const angleLabel = getProductAngleLabel(index);
  const cleanTitle = cleanProductTitleForSeo(product.title || '') || (product.primaryKeyword || 'Marine Spare Part');
  const prefixedTitle =
    primaryBrand && !cleanTitle.toLowerCase().includes(primaryBrand.toLowerCase())
      ? `${primaryBrand} ${cleanTitle}`
      : cleanTitle;
  const code = (product.modelNumber || product.sku || '').trim();
  const withCode =
    code && !prefixedTitle.toLowerCase().includes(code.toLowerCase())
      ? `${prefixedTitle} (${code})`
      : prefixedTitle;

  if (
    index === 0 &&
    product.imageAlt &&
    product.imageAlt.trim().length >= 12 &&
    (!primaryBrand || product.imageAlt.toLowerCase().includes(primaryBrand.toLowerCase()))
  ) {
    const baseAlt = product.imageAlt.trim().replace(/\s*\|\s*Corona Marine.*$/i, '');
    return `${baseAlt} - ${angleLabel} | Corona Marine Parts`;
  }

  return `${withCode} - ${angleLabel} | Corona Marine Parts`;
}

export function collectProductImageUrls(
  product: {
    _id?: any;
    title?: string | null;
    slug?: string | null;
    primaryKeyword?: string | null;
    brandName?: string | null;
    brand?: { name?: string | null } | null;
    modelNumber?: string | null;
    sku?: string | null;
    image?: string | null;
    images?: Array<string | null> | null;
  },
  baseUrl: string = SITE_URL
): string[] {
  return getProductSeoImageUrls(product, baseUrl);
}

export function getGscInspectUrl(targetUrl: string): string {
  const propertyId = `${SITE_URL}/`;
  return `https://search.google.com/search-console/inspect?resource_id=${encodeURIComponent(propertyId)}&id=${encodeURIComponent(targetUrl)}`;
}

export function escapeXmlAttr(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const COMPANY_INFO = {
  name: 'Corona Marine Parts',
  alternateName: 'Corona Marine',
  phoneDisplay: '+91 93765 02550',
  phoneSchema: '+91-93765-02550',
  phoneHref: 'tel:+919376502550',
  whatsappHref: 'https://wa.me/919376502550',
  email: 'sales@coronamarineparts.com',
  foundingDate: '2023',
  streetAddress: 'PLOT NO. F/14/4, GODOWN NO. A/11 BEST INDUSTRIAL PARK, MADHIYA ROAD, KUMBHARWADA',
  city: 'Bhavnagar',
  region: 'Gujarat',
  postalCode: '364006',
  country: 'IN',
  fullAddress: 'Plot No. F/14/4, Godown No. A/11 Best Industrial Park, Madhiya Road, Kumbharwada, Bhavnagar, Gujarat 364006, India',
  linkedin: 'https://www.linkedin.com/company/corona-marine-parts/',
  facebook: 'https://www.facebook.com/coronamarineparts',
};
