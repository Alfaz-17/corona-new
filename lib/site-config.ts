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

export function collectProductImageUrls(
  product: { image?: string | null; images?: Array<string | null> | null },
  baseUrl: string = SITE_URL
): string[] {
  const seen = new Set<string>();
  if (isIndexableImageUrl(product.image)) {
    seen.add(toAbsoluteImageUrl(product.image as string, baseUrl));
  }
  if (Array.isArray(product.images)) {
    for (const img of product.images) {
      if (isIndexableImageUrl(img)) {
        seen.add(toAbsoluteImageUrl(img as string, baseUrl));
      }
    }
  }
  return Array.from(seen);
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
