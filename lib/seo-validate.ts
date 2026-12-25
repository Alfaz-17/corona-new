import { normalizeKeywordsInput, slugifyText } from '@/lib/utils';

export interface ProductSeoGuardrailInput {
  title: string;
  brandName?: string;
  modelNumber?: string;
  mpn?: string;
  sku?: string;
  condition?: string;
  categoryName?: string;
  compatibleWith?: string;
}

export interface ProductSeoSuggestionDraft {
  title?: string;
  primaryKeyword?: string;
  keywords?: string[];
  alternatePartNumbers?: string[];
  slug?: string;
  metaTitle?: string;
  metaDescription?: string;
  summary?: string;
  imageAlt?: string;
  description?: string;
  faqs?: Array<{ question: string; answer: string }>;
}

const UPPERCASE_ACRONYMS = new Set([
  'I/O', 'IO', 'PLC', 'PCB', 'PCBA', 'ODME', 'RBUS', 'RIO', 'RCU', 'CPU',
  'AC', 'DC', 'VDC', 'VAC', 'VHF', 'UHF', 'GPS', 'IMO', 'SOLAS', 'MARPOL',
  'HP', 'AVR', 'PT100', 'RS232', 'RS422', 'RS485', 'NMEA', 'CO2', 'RPM',
  'HMI', 'UPS', 'LED', 'LCD', 'CRT', 'ID', 'PPM', 'MTL', 'ABB', 'JRC',
]);

export function formatProductConditionLabel(condition?: string | null): string {
  const c = String(condition || '').trim().toLowerCase();
  if (c === 'new') return 'New';
  if (c === 'unused') return 'Unused';
  if (c === 'used') return 'Used';
  return 'Reconditioned';
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function lowercaseTypeKeepingAcronyms(typeText: string): string {
  return typeText
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      const upper = word.toUpperCase();
      if (UPPERCASE_ACRONYMS.has(upper)) {
        return upper === 'IO' ? 'I/O' : upper;
      }
      if (/[0-9]/.test(word) && word === word.toUpperCase()) {
        return word;
      }
      return word.toLowerCase();
    })
    .join(' ');
}

export function extractBrandModelPartType(input: ProductSeoGuardrailInput): {
  brand: string;
  model: string;
  partNumber: string;
  type: string;
  conditionWord: string;
} {
  const brand = String(input.brandName || '').split('/')[0].trim();
  const model = String(input.modelNumber || '').trim();
  const rawPart = String(input.mpn || input.sku || '').trim();
  const partNumber = rawPart;
  const conditionWord = formatProductConditionLabel(input.condition);

  let rawType = String(input.title || '')
    .replace(/\s*[|\-–]\s*(Corona Marine Parts?|Marine Automation|Marine Spare Parts).*$/i, '')
    .replace(/^(new|unused|reconditioned|used|refurbished)\s+/i, '')
    .trim();

  const tokensToStrip = [brand, model, partNumber].filter(Boolean);
  for (const token of tokensToStrip) {
    const pattern = new RegExp(`(^|\\s)${escapeRegExp(token)}(?=\\s|$)`, 'ig');
    rawType = rawType.replace(pattern, ' ');
  }
  rawType = rawType.replace(/^[\s\-–|,]+|[\s\-–|,]+$/g, '').replace(/\s+/g, ' ').trim();

  const type = rawType || String(input.title || '').trim() || 'Marine Spare Part';
  return { brand, model, partNumber, type, conditionWord };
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

function stripUnverifiedClaims(text: string, condition?: string): string {
  const isNew = String(condition || '').toLowerCase() === 'new';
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

export function formatFormulaMetaTitle(input: ProductSeoGuardrailInput): string {
  const { brand, model, partNumber, type } = extractBrandModelPartType(input);
  const distinctPart =
    partNumber && partNumber.toLowerCase() !== model.toLowerCase() ? partNumber : '';

  const fixedPrefix = [brand, model, distinctPart].filter(Boolean).join(' ').trim();
  const fullCore = [fixedPrefix, type && type !== fixedPrefix ? type : '']
    .filter(Boolean)
    .join(' ')
    .trim();

  const withBrand = `${fullCore} | Corona Marine`;
  if (withBrand.length <= 60) {
    return withBrand;
  }

  // Rule: If the title is too long, drop "| Corona Marine" first, never the part number.
  if (fullCore.length <= 60) {
    return fullCore;
  }

  if (fixedPrefix && type && type !== fixedPrefix) {
    const budgetForType = Math.max(0, 60 - fixedPrefix.length - 1);
    const words = type.split(/\s+/).filter(Boolean);
    const kept: string[] = [];
    for (const w of words) {
      const candidate = [...kept, w].join(' ');
      if (candidate.length <= budgetForType) {
        kept.push(w);
      } else {
        break;
      }
    }
    const reduced = [fixedPrefix, kept.join(' ')].filter(Boolean).join(' ').trim();
    if (reduced.length <= 60) return reduced;
  }

  return fullCore.slice(0, 60).replace(/[\s|,-]+$/, '');
}

export function formatFormulaMetaDescription(input: ProductSeoGuardrailInput): string {
  const { brand, model, partNumber, type, conditionWord } = extractBrandModelPartType(input);
  const unitName = [brand, model].filter(Boolean).join(' ').trim();
  const distinctPart =
    partNumber && partNumber.toLowerCase() !== model.toLowerCase() ? partNumber : '';
  const partParen = distinctPart ? ` (${distinctPart})` : '';
  const typeLower =
    type && type.toLowerCase() !== unitName.toLowerCase()
      ? lowercaseTypeKeepingAcronyms(type)
      : 'marine spare part';

  const head = [conditionWord, `${unitName}${partParen}`.trim(), typeLower]
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

  const primary = `${head} from Alang, India. 24h dispatch to every port & 30-day return. Request quote.`;
  if (primary.length <= 160 && primary.length >= 130) {
    return primary;
  }
  if (primary.length < 130) {
    const extended = `${head} inspected in Alang, India. 24h dispatch to every port worldwide & 30-day return.`;
    if (extended.length <= 160) return extended;
    return primary;
  }

  const shorterCta = `${head} from Alang, India. 24h dispatch to every port & 30-day return.`;
  if (shorterCta.length <= 160) return shorterCta;

  const minCta = `${head} from Alang, India. 24h dispatch & 30-day return.`;
  if (minCta.length <= 160) return minCta;

  const slice = minCta.slice(0, 157);
  const lastSpace = slice.lastIndexOf(' ');
  return `${(lastSpace >= 120 ? slice.slice(0, lastSpace) : slice).replace(/[,;:\-\s]+$/, '')}.`;
}

export function buildDefaultProductFaqs(
  input: ProductSeoGuardrailInput
): Array<{ question: string; answer: string }> {
  const { brand, model, partNumber, conditionWord } = extractBrandModelPartType(input);
  const unitCode = [brand, model, partNumber && partNumber !== model ? `(${partNumber})` : '']
    .filter(Boolean)
    .join(' ')
    .trim() || input.title;

  return [
    {
      question: `How do I verify ${unitCode} fits my vessel system?`,
      answer:
        'Send a clear photo of your installed nameplate showing the exact part number, suffix, and hardware revision so our team can confirm an exact match before dispatch.',
    },
    {
      question: `What condition and return policy apply to this ${unitCode}?`,
      answer: `Supplied in ${conditionWord.toLowerCase()} condition from Alang, Gujarat. Visual inspection, terminal checks, close-up unit photos, and our 30-day return policy apply to every order.`,
    },
    {
      question: 'How fast is dispatch and which ports do you ship to?',
      answer:
        'Confirmed in-stock units dispatch within 24 hours in ESD export packing via courier or air/sea freight to every major marine port worldwide (Singapore, Dubai, Rotterdam, Piraeus, Houston, and Indian ports).',
    },
  ];
}

export function buildStructuredProductDescription(input: {
  title: string;
  brandName?: string;
  modelNumber?: string;
  mpn?: string;
  sku?: string;
  categoryName?: string;
  compatibleWith?: string;
  condition?: string;
}): string {
  const { brand, model, partNumber, type, conditionWord } = extractBrandModelPartType(input);
  const brandModel = [brand, model].filter(Boolean).join(' ').trim() || input.title.trim();
  const typeLower = lowercaseTypeKeepingAcronyms(type);
  const cleanCat = (input.categoryName || '').trim().toLowerCase();
  const systemText = cleanCat
    ? cleanCat.includes('marine')
      ? `${cleanCat} systems`
      : `marine ${cleanCat} systems`
    : 'shipboard marine automation and machinery systems';
  const compatText = (input.compatibleWith || '').trim()
    ? `${input.compatibleWith!.trim().replace(/\.$/, '')} (verify part number and revision on your installed nameplate)`
    : 'Match the exact manufacturer part number, voltage rating, and revision code on your existing unit';
  const codeText = partNumber && partNumber !== model ? `Part # ${partNumber}` : model || partNumber;

  return [
    `What it is: ${brandModel} is a ${typeLower} used in ${systemText}.`,
    `What it does: Designed to maintain reliable signal monitoring, control interfacing, or protection operation onboard commercial vessels. Replacing like-for-like hardware keeps alarm and machinery control loops stable without panel rewiring.`,
    `This unit: ${conditionWord} condition${codeText ? ` (${codeText})` : ''}; physical inspection, terminal check, close-up unit photos, and revision confirmation provided prior to dispatch.`,
    `Compatibility: ${compatText}.`,
    `Supply: 24-hour dispatch for stocked items in ESD export packing from Bhavnagar/Alang, India to every major port worldwide, backed by our 30-day return policy.`,
    `Action: Send your label photo for a quote.`,
  ].join('\n');
}

export function buildConciseProductDescription(input: {
  title: string;
  brandName?: string;
  modelNumber?: string;
  mpn?: string;
  sku?: string;
  categoryName?: string;
  compatibleWith?: string;
  condition?: string;
}): string {
  return buildStructuredProductDescription(input);
}

export function buildProductFramework(input: ProductSeoGuardrailInput): {
  title: string;
  primaryKeyword: string;
  keywords: string[];
  slug: string;
  metaTitle: string;
  metaDescription: string;
  imageAlt: string;
  description: string;
  faqs: Array<{ question: string; answer: string }>;
} {
  const { brand, model, partNumber, type, conditionWord } = extractBrandModelPartType(input);
  const distinctPart =
    partNumber && partNumber.toLowerCase() !== model.toLowerCase() ? partNumber : '';

  const h1Title = [brand, model, distinctPart, type].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  const metaTitle = formatFormulaMetaTitle({ ...input, title: h1Title });
  const metaDescription = formatFormulaMetaDescription({ ...input, title: h1Title });

  let slug = slugifyText([brand, model, distinctPart, type].filter(Boolean).join(' '));
  if (slug.length > 72) {
    slug = slug.slice(0, 72).replace(/-[^-]*$/, '');
  }

  const primaryKeyword = [brand, model, distinctPart, type]
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

  const keywords = normalizeKeywordsInput([
    brand && model ? `${brand} ${model}` : '',
    brand && distinctPart ? `${brand} ${distinctPart}` : '',
    model && distinctPart ? `${model} ${distinctPart}` : '',
    h1Title,
    `${conditionWord.toLowerCase()} ${[brand, model, type].filter(Boolean).join(' ')}`,
    `${brand ? `${brand} ` : ''}marine spare parts Alang`,
  ]).slice(0, 8);

  const altBase = [brand, model, type].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim() || h1Title;
  const imageAlt = `${altBase}, front view`.slice(0, 125).trim();

  const description = buildStructuredProductDescription({
    ...input,
    title: h1Title,
  });

  const faqs = buildDefaultProductFaqs({
    ...input,
    title: h1Title,
  });

  return {
    title: h1Title,
    primaryKeyword,
    keywords,
    slug,
    metaTitle,
    metaDescription,
    imageAlt,
    description,
    faqs,
  };
}

export function repairProductSeoSuggestion(
  raw: ProductSeoSuggestionDraft,
  input: ProductSeoGuardrailInput
): ProductSeoSuggestionDraft {
  const { brand, model, partNumber, type } = extractBrandModelPartType(input);
  const partToken = (partNumber || model || '').trim();
  const distinctPart =
    partNumber && partNumber.toLowerCase() !== model.toLowerCase() ? partNumber : '';

  const fallbackFramework = buildProductFramework(input);

  // 1. H1 Title: Brand + Model + Part number + Type
  const title = stripUnverifiedClaims(raw.title || '', input.condition) || fallbackFramework.title;

  // 2. Slug: brand-model-partnumber-type
  let slug = slugifyText(raw.slug || '');
  if (!slug || (partToken && !slug.includes(slugifyText(partToken)))) {
    slug = fallbackFramework.slug;
  }
  if (slug.length > 72) {
    slug = slug.slice(0, 72).replace(/-[^-]*$/, '');
  }

  // 3. Primary Keyword
  const primaryKeyword = stripUnverifiedClaims(
    raw.primaryKeyword || fallbackFramework.primaryKeyword,
    input.condition
  ).toLowerCase();

  // 4. Meta Title (50-60 chars; drop "| Corona Marine" first, never drop part number)
  let metaTitle = stripUnverifiedClaims(raw.metaTitle || '', input.condition);
  if (!metaTitle) {
    metaTitle = fallbackFramework.metaTitle;
  }
  if (partToken && !metaTitle.toLowerCase().includes(partToken.toLowerCase())) {
    metaTitle = fallbackFramework.metaTitle;
  }
  if (metaTitle.length > 60) {
    const withoutSuffix = metaTitle.replace(/\s*\|\s*Corona Marine( Parts)?$/i, '').trim();
    if (withoutSuffix.length <= 60) {
      metaTitle = withoutSuffix;
    } else {
      metaTitle = formatFormulaMetaTitle({ ...input, title });
    }
  }
  if (metaTitle.length < 30 && !metaTitle.toLowerCase().includes('corona marine')) {
    const withSuffix = `${metaTitle} | Corona Marine`;
    metaTitle = withSuffix.length <= 60 ? withSuffix : fallbackFramework.metaTitle;
  }

  // 5. Meta Description (130-160 chars; Condition + Brand Model (Part no.) + Type + location + action)
  let metaDescription = stripUnverifiedClaims(raw.metaDescription || '', input.condition);
  const { conditionWord } = extractBrandModelPartType(input);
  if (
    !metaDescription ||
    metaDescription.length < 110 ||
    !metaDescription.toLowerCase().startsWith(conditionWord.toLowerCase()) ||
    (distinctPart && !metaDescription.toLowerCase().includes(distinctPart.toLowerCase()))
  ) {
    metaDescription = fallbackFramework.metaDescription;
  }
  if (metaDescription.length > 160) {
    const slice = metaDescription.slice(0, 157);
    const lastPeriod = slice.lastIndexOf('.');
    if (lastPeriod >= 125) {
      metaDescription = slice.slice(0, lastPeriod + 1);
    } else {
      const lastSpace = slice.lastIndexOf(' ');
      metaDescription = `${(lastSpace >= 120 ? slice.slice(0, lastSpace) : slice).replace(/[,;:\-\s]+$/, '')}.`;
    }
  }

  // 6. Keywords (2-8 clean terms)
  const keywords = normalizeKeywordsInput([
    ...(Array.isArray(raw.keywords) ? raw.keywords : []),
    ...fallbackFramework.keywords,
  ]).slice(0, 8);

  // 7. Image Alt: Brand Model Type, view shown
  let imageAlt = stripUnverifiedClaims(raw.imageAlt || '', input.condition)
    .replace(/\s*\|\s*Corona Marine.*$/i, '')
    .trim();
  const expectedBase = [brand, model, type].filter(Boolean).join(' ').trim();
  if (!imageAlt || imageAlt.length < 10) {
    imageAlt = `${expectedBase || title}, front view`;
  } else if (!/,\s*(front view|front|label|terminals|side view|view \d+)$/i.test(imageAlt)) {
    imageAlt = `${imageAlt}, front view`;
  }
  if (imageAlt.length > 125) {
    imageAlt = `${expectedBase.slice(0, 110)}, front view`.trim();
  }

  // 8. Description: keep structured multi-line template cleanly within 205 words
  let description = raw.description
    ? String(raw.description)
        .replace(/\bthis listing presents (a |an )?(high-quality )?/gi, '')
        .trim()
    : '';
  const hasTemplateSections =
    /what it is:/i.test(description) && (/what it does:/i.test(description) || /marine system role/i.test(description));
  const words = description ? description.split(/\s+/).filter(Boolean) : [];
  if (!description || !hasTemplateSections || words.length > 205 || isLegacyBloatedDescription(description)) {
    description = fallbackFramework.description;
  }

  const summary =
    (raw.summary || '').trim() ||
    `${brand ? `${brand} ` : ''}${model || title} marine spare part from Alang, India (${conditionWord.toLowerCase()} condition, 24h dispatch & 30-day return).`.replace(/\s+/g, ' ').trim();

  const alternatePartNumbers = normalizeKeywordsInput([
    ...(Array.isArray(raw.alternatePartNumbers) ? raw.alternatePartNumbers : []),
    model,
    partNumber,
    model ? model.replace(/-/g, ' ') : '',
    model ? model.replace(/[\s-]+/g, '') : '',
  ]).slice(0, 6);

  const faqs =
    Array.isArray(raw.faqs) && raw.faqs.length >= 2
      ? raw.faqs
          .filter((f) => f?.question?.trim() && f?.answer?.trim())
          .slice(0, 3)
          .map((f) => ({ question: f.question.trim(), answer: f.answer.trim() }))
      : fallbackFramework.faqs;

  return {
    title,
    primaryKeyword,
    keywords,
    alternatePartNumbers,
    slug,
    metaTitle,
    metaDescription,
    summary,
    imageAlt,
    description,
    faqs,
  };
}
