import { normalizeKeywordsInput, slugifyText } from '@/lib/utils';

export interface ProductSeoGuardrailInput {
  title: string;
  brandName?: string;
  modelNumber?: string;
  sku?: string;
  condition?: string;
}

export interface ProductSeoSuggestionDraft {
  primaryKeyword?: string;
  keywords?: string[];
  slug?: string;
  metaTitle?: string;
  metaDescription?: string;
  imageAlt?: string;
  description?: string;
}

export function isLegacyBloatedDescription(text?: string | null): boolean {
  const raw = String(text || '').trim();
  if (!raw) return false;
  const wordCount = raw.split(/\s+/).filter(Boolean).length;
  if (wordCount > 180) return true;
  return /this listing presents|indispensable component|meticulously refurbished|circular economy|empowers engineers|embodies both sustainability|stringent quality checks|economically sensible|challenging operational settings|continuously monitoring/i.test(
    raw
  );
}

export function buildConciseProductDescription(input: {
  title: string;
  brandName?: string;
  modelNumber?: string;
  sku?: string;
  categoryName?: string;
  compatibleWith?: string;
  condition?: string;
}): string {
  const title = (input.title || '').trim() || 'Marine spare component';
  const brand = (input.brandName || '').trim();
  const partCodes = [input.modelNumber, input.sku]
    .map((v) => String(v || '').trim())
    .filter(Boolean);
  const codeText = partCodes.length > 0 ? ` (${Array.from(new Set(partCodes)).join(' / ')})` : '';
  const conditionText =
    input.condition === 'new'
      ? 'new'
      : input.condition === 'used'
        ? 'used'
        : 'reconditioned';
  const categoryPart = input.categoryName
    ? ` for ${input.categoryName.toLowerCase()} applications`
    : ' for marine vessel systems';
  const compatPart = input.compatibleWith
    ? ` Compatible systems: ${input.compatibleWith.trim().replace(/\.$/, '')}.`
    : '';
  const brandPrefix = brand && !title.toLowerCase().includes(brand.toLowerCase()) ? `${brand} ` : '';

  return `The ${brandPrefix}${title}${codeText} is supplied in ${conditionText} condition${categoryPart}. Corona Marine Parts sources stock from Alang, India, inspects the nameplate and terminals before dispatch, and confirms unit condition and written warranty terms on your quote.${compatPart}`.replace(/\s+/g, ' ').trim();
}

function stripUnverifiedClaims(text: string, condition?: string): string {
  const isNew = condition === 'new';
  let out = String(text || '')
    .replace(/\bthis listing presents (a |an )?(high-quality )?/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!isNew) {
    out = out
      .replace(/\b100%\s+genuine\b/gi, 'inspected marine')
      .replace(/\bbrand[\s-]+new\b/gi, 'inspected')
      .replace(/\b(iso\s*9001\s*)?certified\b/gi, 'inspected')
      .replace(/\boem\s+warranty\b/gi, 'written warranty terms')
      .replace(/\bguaranteed\b/gi, 'verified before dispatch')
      .replace(/\bimo\s+cyber\s+compliant\b/gi, 'vessel-ready');
  }
  return out.replace(/\s+/g, ' ').trim();
}

export function repairProductSeoSuggestion(
  raw: ProductSeoSuggestionDraft,
  input: ProductSeoGuardrailInput
): ProductSeoSuggestionDraft {
  const partToken = (input.sku || input.modelNumber || '').trim();
  const brand = (input.brandName || '').trim();
  const cleanTitle = (input.title || '').trim();

  // 1. Slug: enforce typo fix & ensure part number/model stays present
  let slug = slugifyText(raw.slug || cleanTitle);
  if (partToken) {
    const pnSlug = slugifyText(partToken);
    if (pnSlug && !slug.includes(pnSlug)) {
      slug = slugifyText(`${brand} ${pnSlug} ${cleanTitle}`) || slug;
    }
  }
  if (slug.length > 72) {
    slug = slug.slice(0, 72).replace(/-[^-]*$/, '');
  }

  // 2. Primary Keyword
  const primaryKeyword = stripUnverifiedClaims(
    raw.primaryKeyword || `${brand} ${partToken} ${cleanTitle}`.replace(/\s+/g, ' '),
    input.condition
  ).toLowerCase();

  // 3. Meta Title (30-62 chars)
  let metaTitle = stripUnverifiedClaims(raw.metaTitle || cleanTitle, input.condition);
  if (partToken && !metaTitle.toLowerCase().includes(partToken.toLowerCase())) {
    metaTitle = `${brand ? `${brand} ` : ''}${partToken} ${metaTitle}`.trim();
  }
  if (metaTitle.length > 62) {
    const withoutSuffix = metaTitle.replace(/\s*\|\s*Corona Marine( Parts)?$/i, '').trim();
    if (withoutSuffix.length <= 47) {
      metaTitle = `${withoutSuffix} | Corona Marine`;
    } else if (withoutSuffix.length <= 62) {
      metaTitle = withoutSuffix;
    } else {
      const slice = withoutSuffix.slice(0, 62);
      const lastSpace = slice.lastIndexOf(' ');
      metaTitle = (lastSpace >= 36 ? slice.slice(0, lastSpace) : slice).replace(/[|,\-\s]+$/, '');
    }
  }
  if (metaTitle.length < 30 && !metaTitle.toLowerCase().includes('marine')) {
    metaTitle = `${metaTitle} Marine Spare Parts`;
  }
  if (metaTitle.length < 36 && !metaTitle.toLowerCase().includes('corona marine')) {
    const withBrand = `${metaTitle} | Corona Marine`;
    if (withBrand.length <= 62) metaTitle = withBrand;
  }
  if (metaTitle.length < 30) {
    metaTitle = `${metaTitle} Alang India`.slice(0, 62).trim();
  }

  // 4. Meta Description (115-160 chars)
  let metaDescription = stripUnverifiedClaims(raw.metaDescription || '', input.condition);
  if (!metaDescription || metaDescription.length < 50) {
    metaDescription = `${brand ? `${brand} ` : ''}${partToken ? `${partToken} ` : ''}${cleanTitle} from Alang, India. Inspected before dispatch, condition stated on quote, worldwide shipping. Request a quote.`;
  }
  if (metaDescription.length > 160) {
    const slice = metaDescription.slice(0, 157);
    const lastPeriod = slice.lastIndexOf('.');
    if (lastPeriod >= 115) {
      metaDescription = slice.slice(0, lastPeriod + 1);
    } else {
      const lastSpace = slice.lastIndexOf(' ');
      metaDescription = `${(lastSpace >= 115 ? slice.slice(0, lastSpace) : slice).replace(/[,;:\-\s]+$/, '')}.`;
    }
  } else if (metaDescription.length < 115) {
    const appended = `${metaDescription.replace(/\.+$/, '')}. Inspected in Alang, India with worldwide shipping. Request a quote.`;
    metaDescription = appended.length <= 160 ? appended : appended.slice(0, 157).trimEnd() + '.';
  }

  // 5. Keywords (deduplicated 2-8 clean terms)
  const keywords = normalizeKeywordsInput([
    ...(Array.isArray(raw.keywords) ? raw.keywords : []),
    brand && partToken ? `${brand} ${partToken}` : '',
    partToken ? `${partToken} marine spare parts` : '',
    brand ? `${brand} marine spares` : '',
    cleanTitle ? `${cleanTitle} marine spares` : '',
    'ship automation spare parts Alang',
  ]).slice(0, 8);

  // 6. Image Alt
  let imageAlt = stripUnverifiedClaims(
    raw.imageAlt || `${brand ? `${brand} ` : ''}${cleanTitle} - Front View | Corona Marine Parts`,
    input.condition
  );
  if (imageAlt.length > 125) {
    imageAlt = imageAlt.slice(0, 125).trim();
  }

  // 7. Description: keep concise B2B technical copy (~50-110 words max)
  let description = raw.description
    ? stripUnverifiedClaims(raw.description, input.condition)
    : '';
  if (description) {
    const words = description.split(/\s+/).filter(Boolean);
    if (words.length > 115 || isLegacyBloatedDescription(description)) {
      const sentences = description.split(/(?<=[.!?])\s+/).filter(Boolean);
      const compact: string[] = [];
      let totalWords = 0;
      for (const sentence of sentences) {
        const w = sentence.split(/\s+/).filter(Boolean).length;
        if (compact.length > 0 && totalWords + w > 95) break;
        compact.push(sentence);
        totalWords += w;
        if (compact.length >= 3) break;
      }
      description = compact.join(' ').trim();
      if (!description || isLegacyBloatedDescription(description)) {
        description = buildConciseProductDescription(input);
      }
    }
  }

  return {
    primaryKeyword,
    keywords,
    slug,
    metaTitle,
    metaDescription,
    imageAlt,
    description,
  };
}
