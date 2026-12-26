import { brandToSlug, formatBrandDisplayName, getProductSlug, isObjectIdString, slugifyText } from '@/lib/utils';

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

const PLACEHOLDER_BRAND_NAMES = new Set([
  'unbranded',
  'unknown',
  'n/a',
  'na',
  'none',
  'generic',
  'other',
  'unspecified',
]);

export function isPlaceholderBrand(name?: string | null): boolean {
  if (!name) return true;
  const normalized = name.trim().toLowerCase();
  return !normalized || PLACEHOLDER_BRAND_NAMES.has(normalized);
}

export function getPrimaryBrandLabel(product?: {
  brandName?: string | null;
  brand?: { name?: string | null } | null;
} | null): string {
  const raw = (product?.brandName || product?.brand?.name || '').trim();
  if (!raw) return '';
  const primary = raw.split('/')[0].trim();
  return isPlaceholderBrand(primary) ? '' : primary;
}

export function getProductBrandLinks(product?: {
  title?: string | null;
  brandName?: string | null;
  brand?: { name?: string | null } | null;
} | null): Array<{ name: string; slug: string }> {
  const raw = (product?.brandName || product?.brand?.name || '').trim();
  if (!raw || isPlaceholderBrand(raw)) return [];

  const titleLower = (product?.title || '').toLowerCase();
  const lower = `${raw} ${titleLower}`.toLowerCase();
  const entries: Array<{ name: string; slug: string }> = [];
  const seen = new Set<string>();

  const pushEntry = (label: string, explicitSlug?: string) => {
    const clean = label.trim();
    if (!clean || isPlaceholderBrand(clean)) return;
    const slug = explicitSlug || brandToSlug(clean);
    if (!slug || seen.has(slug)) return;
    seen.add(slug);
    entries.push({ name: formatBrandDisplayName(clean), slug });
  };

  if (lower.includes('hyundai') && (lower.includes('nor control') || lower.includes('norcontrol'))) {
    pushEntry('Norcontrol', 'norcontrol');
    pushEntry('Hyundai', 'hyundai');
    return entries;
  }
  if (lower.includes('camille bauer') && lower.includes('kinax')) {
    pushEntry('Camille Bauer', 'camille-bauer');
    pushEntry('KINAX', 'kinax');
    return entries;
  }
  if (lower.includes('consilium')) {
    pushEntry('Consilium', 'consilium');
    return entries;
  }
  if (lower.includes('schaller')) {
    pushEntry('Schaller Automation', 'schaller-automation');
    return entries;
  }

  for (const part of raw.split('/')) {
    pushEntry(part);
  }

  return entries;
}

/**
 * Ensures any page <title> fits cleanly within Google/Semrush <= maxLen (60) chars
 * and returns a string safe to pass as Next.js `title: { absolute: ... }`.
 */
export function formatAbsoluteSeoTitle(
  rawTitle: string,
  maxLen = 60,
  brandSuffix = 'Corona Marine Parts'
): string {
  let clean = String(rawTitle || '')
    .replace(/alaram/gi, (m) => (m === m.toUpperCase() ? 'ALARM' : m[0] === 'A' ? 'Alarm' : 'alarm'))
    .replace(/\s+/g, ' ')
    .trim();

  if (!clean) return 'Corona Marine Parts';

  // Strip duplicate trailing site names (e.g. "... | Corona Marine Parts | Corona Marine Parts")
  clean = clean.replace(/(\s*\|\s*Corona Marine(?:\s+Parts)?){2,}$/i, ' | Corona Marine Parts');

  const hasBrand = /corona marine/i.test(clean);
  if (!hasBrand) {
    if (clean.length + 3 + brandSuffix.length <= maxLen) {
      return `${clean} | ${brandSuffix}`;
    }
    const shortBrand = 'Corona Marine';
    if (clean.length + 3 + shortBrand.length <= maxLen) {
      return `${clean} | ${shortBrand}`;
    }
  }

  if (clean.length <= maxLen) return clean;

  // Try shortening " | Corona Marine Parts" -> " | Corona Marine"
  const shorterBrand = clean.replace(/\s*\|\s*Corona Marine Parts$/i, ' | Corona Marine');
  if (shorterBrand.length <= maxLen) return shorterBrand;

  // Drop trailing brand suffix so model/part numbers survive truncation
  const stripped = clean.replace(/\s*\|\s*Corona Marine(?:\s+Parts)?$/i, '').trim();
  if (stripped.length <= maxLen && stripped.length > 0) return stripped;

  const source = stripped || clean;
  const sliced = source.slice(0, maxLen).replace(/\s+\S*$/, '').replace(/[\s\-|:,/]+$/, '').trim();
  return sliced || source.slice(0, maxLen).trim();
}

export function getProductAngleSlug(index: number): string {
  if (index === 0) return 'front';
  if (index === 1) return 'label';
  if (index === 2) return 'terminals';
  if (index === 3) return 'side';
  return `view-${index + 1}`;
}

export function getProductAngleLabel(index: number): string {
  if (index === 0) return 'front view';
  if (index === 1) return 'label';
  if (index === 2) return 'terminals';
  if (index === 3) return 'side view';
  return `view ${index + 1}`;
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
  mpn?: string | null;
  sku?: string | null;
}): string {
  const primaryBrand = getPrimaryBrandLabel(product);
  const modelToken = (product.modelNumber || '').trim();
  const partToken = (product.mpn || product.sku || '').trim();

  // Formula: brand-model-partnumber when Brand + (Model or Part #) exist
  const codeParts: string[] = [];
  if (primaryBrand) codeParts.push(primaryBrand);
  if (modelToken && !codeParts.join(' ').toLowerCase().includes(modelToken.toLowerCase())) {
    codeParts.push(modelToken);
  }
  if (partToken && !codeParts.join(' ').toLowerCase().includes(partToken.toLowerCase())) {
    codeParts.push(partToken);
  }

  let base = '';
  if ((modelToken || partToken) && codeParts.length >= 2) {
    base = slugifyText(codeParts.join(' '));
  } else {
    const rawCore =
      cleanProductTitleForSeo(product.title || '') ||
      (product.primaryKeyword || '').trim() ||
      (product.slug || '').replace(/-/g, ' ');
    const fallbackParts: string[] = [];
    if (primaryBrand && !rawCore.toLowerCase().includes(primaryBrand.toLowerCase())) {
      fallbackParts.push(primaryBrand);
    }
    if (rawCore) fallbackParts.push(rawCore);
    if (partToken && !fallbackParts.join(' ').toLowerCase().includes(partToken.toLowerCase())) {
      fallbackParts.push(partToken);
    }
    base = slugifyText(fallbackParts.join(' '));
  }

  if (base.length > 72) {
    base = base.slice(0, 72).replace(/-[^-]*$/, '');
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
    mpn?: string | null;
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
    mpn?: string | null;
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
    mpn?: string | null;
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
    mpn?: string | null;
    sku?: string | null;
    category?: { name?: string | null } | null;
  },
  index: number
): string {
  const primaryBrand = getPrimaryBrandLabel(product);
  const angleLabel = getProductAngleLabel(index);

  if (
    product.imageAlt &&
    product.imageAlt.trim().length >= 8 &&
    (!primaryBrand || product.imageAlt.toLowerCase().includes(primaryBrand.toLowerCase()))
  ) {
    const cleanedCustomAlt = product.imageAlt
      .trim()
      .replace(/\s*\|\s*Corona Marine.*$/i, '')
      .replace(/\s*[-,]\s*(front view|front|label|nameplate\s*&?\s*part number|terminals view|terminals|rear terminals\s*&?\s*connectors|side view|inspection view \d+|view \d+)$/i, '')
      .trim();
    if (cleanedCustomAlt.length >= 6) {
      return `${cleanedCustomAlt}, ${angleLabel}`;
    }
  }

  // Formula: Brand Model Type, view shown
  let rawTitle = cleanProductTitleForSeo(product.title || '') || (product.primaryKeyword || 'Marine Spare Part');
  const partToken = (product.mpn || product.sku || '').trim();
  if (partToken && partToken.toLowerCase() !== (product.modelNumber || '').trim().toLowerCase()) {
    const escapedPart = partToken.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    rawTitle = rawTitle.replace(new RegExp(`\\s+${escapedPart}(?=\\s|$)`, 'i'), ' ').replace(/\s+/g, ' ').trim();
  }

  const prefixedTitle =
    primaryBrand && !rawTitle.toLowerCase().includes(primaryBrand.toLowerCase())
      ? `${primaryBrand} ${rawTitle}`
      : rawTitle;
  const modelToken = (product.modelNumber || '').trim();
  const baseText =
    modelToken && !prefixedTitle.toLowerCase().includes(modelToken.toLowerCase())
      ? `${prefixedTitle} ${modelToken}`
      : prefixedTitle;

  return `${baseText}, ${angleLabel}`;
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
    mpn?: string | null;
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
