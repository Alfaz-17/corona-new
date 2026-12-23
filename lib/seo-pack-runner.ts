import connectToDatabase from '@/lib/db';
import { Product } from '@/lib/models';
import { findCatalogEntryForProduct } from '@/lib/product-seo-catalog-73';
import { evaluateProductSeo } from '@/lib/seo-score';
import {
  buildConciseProductDescription,
  isLegacyBloatedDescription,
  repairProductSeoSuggestion,
} from '@/lib/seo-validate';
import { getPrimaryBrandLabel } from '@/lib/site-config';
import { getProductSlug, isObjectIdString, normalizeKeywordsInput, slugifyText } from '@/lib/utils';

interface DuplicateBucketDef {
  label: string;
  pattern: RegExp;
  recommendation: string;
}

const DUPLICATE_BUCKETS: DuplicateBucketDef[] = [
  {
    label: 'Norcontrol / Hyundai SAU-8810 (Items 25, 36, 49)',
    pattern: /sau[-_\s]?8810/i,
    recommendation:
      'Competes across 3 listings. Keep 1 primary SAU-8810 page and merge others or assign distinct revision/suffix codes (e.g. VT25-373-99/X9).',
  },
  {
    label: 'MEW113 Control Boards (Items 62 & 64)',
    pattern: /mew[-_\s]?113/i,
    recommendation:
      'Two MEW113 pages compete. Verify nameplate (e.g. Musasino MEW-113 tank gauging) and merge or differentiate revision/condition.',
  },
  {
    label: 'ODME Oil Discharge Monitoring (Items 1 & 10)',
    pattern: /\bodme\b/i,
    recommendation:
      'Ensure Item 1 stays focused on general/other ODME units & spares while Item 10 covers ODME MK III specifically.',
  },
  {
    label: 'Consilium NSAC1 vs Nittan NSAC1 (Items 22 & 24)',
    pattern: /nsac[-_\s]?1/i,
    recommendation:
      'Verify physical nameplate manufacturer on both units so the same model is not split across conflicting brands.',
  },
  {
    label: 'Consilium Salwico SPK2 / Rack (Items 26 & 39)',
    pattern: /spk[-_\s]?2/i,
    recommendation:
      'Clearly separate the full Salwico rack (UTK2/LPK2/SPK2) from the standalone SPK2 card (verify part no. e.g. 042101).',
  },
];

async function resolveUniqueSlug(baseSlug: string, excludeId: any): Promise<string> {
  const cleanBase = slugifyText(baseSlug) || `marine-spare-part-${String(excludeId).slice(-6)}`;
  const safeBase = cleanBase.length >= 3 ? cleanBase : `part-${cleanBase}-${String(excludeId).slice(-4)}`;
  const existing = await Product.findOne({ slug: safeBase, _id: { $ne: excludeId } }).lean();
  if (!existing) return safeBase;
  return `${safeBase}-${String(excludeId).slice(-4)}`;
}

function foldAccents(text: string): string {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function cleanProductTitle(rawTitle: string, curatedTitle?: string): string {
  const trimmed = String(rawTitle || '').trim();
  if (!trimmed) return curatedTitle || '';
  if (/alaram/i.test(trimmed) && curatedTitle) {
    return curatedTitle;
  }
  const lettersOnly = trimmed.replace(/[^a-zA-Z]/g, '');
  if (trimmed.length <= 12 && lettersOnly.length > 0 && lettersOnly === lettersOnly.toUpperCase() && curatedTitle) {
    return curatedTitle;
  }
  const stripped = trimmed
    .replace(
      /\s*[|\-–]\s*(Marine Automation|PCB CARDS|Engine\s*&?\s*Machinery(\s*Spare Parts)?|Marine Control Panels|Marine Spare Parts|Fire\s*&?\s*Safety|Industrial Electronics).*$/i,
      ''
    )
    .replace(/\s+/g, ' ')
    .trim();
  return stripped || curatedTitle || trimmed;
}

function ensureProductSpecs(product: any, compatibleWith?: string): boolean {
  const currentSpecs =
    product.specifications && typeof product.specifications === 'object' && !Array.isArray(product.specifications)
      ? { ...product.specifications }
      : {};
  const existingKeys = Object.keys(currentSpecs).filter(
    (k) => currentSpecs[k] !== undefined && currentSpecs[k] !== null && String(currentSpecs[k]).trim() !== ''
  );
  if (existingKeys.length >= 2) return false;

  if (!currentSpecs['Sourcing']) {
    currentSpecs['Sourcing'] = 'Alang Shipyard, India';
  }
  if (!currentSpecs['Export']) {
    currentSpecs['Export'] = 'Worldwide Shipping';
  }
  if (compatibleWith && !currentSpecs['Compatible Systems'] && Object.keys(currentSpecs).length < 3) {
    currentSpecs['Compatible Systems'] = compatibleWith;
  }
  product.specifications = currentSpecs;
  if (typeof product.markModified === 'function') {
    product.markModified('specifications');
  }
  return true;
}

export interface RunCatalogPackOptions {
  mode: 'preview' | 'apply';
  overwriteDescriptions?: boolean;
  fixAlaramSlugs?: boolean;
}

export async function runCatalogSeoPack(options: RunCatalogPackOptions) {
  const mode = options.mode === 'apply' ? 'apply' : 'preview';
  const overwriteDescriptions = Boolean(options.overwriteDescriptions);
  const fixAlaramSlugs = options.fixAlaramSlugs !== false;

  await connectToDatabase();
  const products = await Product.find({}).populate('category brand');

  const matches: any[] = [];
  const unmatched: any[] = [];
  const belowPerfectProducts: Array<{ _id: string; title: string; score: number; missingLabels: string[] }> = [];
  let typoSlugCount = 0;
  let bloatedDescCount = 0;
  let updatedCount = 0;
  let descriptionsUpdatedCount = 0;
  let slugsFixedCount = 0;
  let perfectScoreCount = 0;
  const revalidatedPaths = new Set<string>();

  for (const product of products) {
    const currentSlug = (product.slug || '').trim();
    const hasSlugIssue =
      !currentSlug ||
      currentSlug.length < 3 ||
      !/^[a-z0-9-]+$/.test(currentSlug) ||
      isObjectIdString(currentSlug) ||
      currentSlug.toLowerCase().includes('alaram');

    if (hasSlugIssue) typoSlugCount++;
    if (isLegacyBloatedDescription(product.description)) bloatedDescCount++;

    const brandLabel = (product.brandName || (product.brand as any)?.name || '').trim();
    const categoryLabel = ((product.category as any)?.name || '').trim();

    const entry = findCatalogEntryForProduct({
      title: product.title,
      slug: currentSlug,
      modelNumber: product.modelNumber,
      sku: product.sku,
    });

    if (entry) {
      const proposedSlug =
        hasSlugIssue || currentSlug.toLowerCase().includes('fire-alaram')
          ? entry.fixedSlug
          : currentSlug;

      matches.push({
        productId: String(product._id),
        itemNumber: entry.itemNumber,
        currentTitle: product.title,
        currentSlug: getProductSlug(product as any),
        proposedSlug,
        matchedPrimaryKeyword: entry.primaryKeyword,
        proposedMetaTitle: entry.metaTitle,
        verificationNote: entry.verificationNote || null,
        duplicateGroup: entry.duplicateGroup || null,
        hasSlugIssue,
      });

      if (mode === 'apply') {
        const cleanedTitle = cleanProductTitle(product.title, entry.productTitle);
        if (cleanedTitle && cleanedTitle !== product.title) {
          product.title = cleanedTitle;
        }

        product.primaryKeyword = entry.primaryKeyword;
        product.keywords = normalizeKeywordsInput([
          ...(Array.isArray(product.keywords) ? product.keywords : []),
          ...entry.keywords,
          entry.brandName ? `${entry.brandName} marine spare parts` : '',
        ]);
        product.metaTitle = entry.metaTitle;
        product.metaDescription = entry.metaDescription;

        const currentWordCount = (product.description || '').trim().split(/\s+/).filter(Boolean).length;
        if (
          overwriteDescriptions ||
          currentWordCount < 30 ||
          currentWordCount > 180 ||
          isLegacyBloatedDescription(product.description)
        ) {
          if (product.description !== entry.pageContent) {
            product.description = entry.pageContent;
            descriptionsUpdatedCount++;
          }
        }

        const primaryBrand = getPrimaryBrandLabel({ brandName: entry.brandName || brandLabel });
        const cleanExistingAlt = (product.imageAlt || '').trim();
        const missingBrandInAlt =
          Boolean(primaryBrand) &&
          !foldAccents(cleanExistingAlt).includes(foldAccents(primaryBrand));
        const hasDuplicateByPhrase = /\bby\s+/i.test(cleanExistingAlt);
        if (
          cleanExistingAlt.length < 10 ||
          missingBrandInAlt ||
          hasDuplicateByPhrase ||
          /alaram/i.test(cleanExistingAlt)
        ) {
          const brandPrefix =
            primaryBrand && !foldAccents(entry.primaryKeyword).includes(foldAccents(primaryBrand))
              ? `${primaryBrand} `
              : '';
          product.imageAlt = entry.imageAlt || `${brandPrefix}${entry.primaryKeyword} | Corona Marine Parts`;
        }

        if (!product.compatibleWith && entry.compatibleWith) {
          product.compatibleWith = entry.compatibleWith;
        }
        if (entry.brandName && (!product.brandName || foldAccents(product.brandName) !== foldAccents(entry.brandName))) {
          product.brandName = entry.brandName;
        }
        if (!product.modelNumber && entry.modelNumber) {
          product.modelNumber = entry.modelNumber;
        }
        if (!product.sku && entry.sku) {
          product.sku = entry.sku;
        }
        if (!product.mpn && (entry.mpn || entry.sku || entry.modelNumber)) {
          product.mpn = entry.mpn || entry.sku || entry.modelNumber;
        }
        if (entry.summary && !product.summary) {
          product.summary = entry.summary;
        }
        if (entry.alternatePartNumbers && entry.alternatePartNumbers.length > 0) {
          product.alternatePartNumbers = normalizeKeywordsInput([
            ...(Array.isArray(product.alternatePartNumbers) ? product.alternatePartNumbers : []),
            ...entry.alternatePartNumbers,
          ]);
        }
        if (
          entry.faqs &&
          entry.faqs.length > 0 &&
          (!Array.isArray(product.faq) || product.faq.length === 0)
        ) {
          product.faq = entry.faqs;
        }

        if (hasSlugIssue && fixAlaramSlugs) {
          const nextSlug = await resolveUniqueSlug(
            entry.fixedSlug || product.title || currentSlug,
            product._id
          );
          if (nextSlug && nextSlug !== product.slug) {
            product.slug = nextSlug;
            slugsFixedCount++;
          }
        }

        ensureProductSpecs(product, product.compatibleWith || entry.compatibleWith);
        await product.save();
        updatedCount++;
        revalidatedPaths.add(`/product/${getProductSlug(product as any)}`);
      }
    } else {
      unmatched.push({
        _id: String(product._id),
        title: product.title,
        slug: getProductSlug(product as any),
      });

      if (mode === 'apply') {
        const cleanedTitle = cleanProductTitle(product.title);
        if (cleanedTitle && cleanedTitle !== product.title) {
          product.title = cleanedTitle;
        }

        const repaired = repairProductSeoSuggestion(
          {
            primaryKeyword: product.primaryKeyword,
            keywords: Array.isArray(product.keywords) ? product.keywords : [],
            slug: currentSlug,
            metaTitle: product.metaTitle,
            metaDescription: product.metaDescription,
            imageAlt: product.imageAlt,
          },
          {
            title: product.title || 'Marine Spare Part',
            brandName: brandLabel,
            modelNumber: product.modelNumber,
            sku: product.sku,
            condition: product.condition,
          }
        );

        if (!product.primaryKeyword || product.primaryKeyword.trim().length < 3) {
          product.primaryKeyword = repaired.primaryKeyword;
        }

        const mergedKeywords = normalizeKeywordsInput([
          ...(Array.isArray(product.keywords) ? product.keywords : []),
          ...(repaired.keywords || []),
          product.title ? `${product.title} spare part` : '',
          'marine spare parts Alang',
        ]);
        product.keywords = mergedKeywords;

        const existingMt = (product.metaTitle || '').trim();
        if (existingMt.length < 30 || existingMt.length > 65 || /corona marine parts.*corona marine parts/i.test(existingMt)) {
          product.metaTitle = repaired.metaTitle;
        }

        const existingMd = (product.metaDescription || '').trim();
        if (existingMd.length < 110 || existingMd.length > 165) {
          product.metaDescription = repaired.metaDescription;
        }

        if (!product.imageAlt || product.imageAlt.trim().length < 10) {
          product.imageAlt =
            repaired.imageAlt && repaired.imageAlt.length >= 10
              ? repaired.imageAlt
              : `${brandLabel ? `${brandLabel} ` : ''}${product.title} | Corona Marine Parts`;
        }

        const currentWordCount = (product.description || '').trim().split(/\s+/).filter(Boolean).length;
        if (
          currentWordCount < 30 ||
          currentWordCount > 180 ||
          isLegacyBloatedDescription(product.description)
        ) {
          const nextDesc = buildConciseProductDescription({
            title: product.title,
            brandName: brandLabel,
            modelNumber: product.modelNumber,
            sku: product.sku,
            categoryName: categoryLabel,
            compatibleWith: product.compatibleWith,
            condition: product.condition,
          });
          if (nextDesc && nextDesc !== product.description) {
            product.description = nextDesc;
            descriptionsUpdatedCount++;
          }
        }

        if (fixAlaramSlugs && hasSlugIssue) {
          const nextSlug = await resolveUniqueSlug(
            repaired.slug || product.title || currentSlug.replace(/alaram/gi, 'alarm'),
            product._id
          );
          if (nextSlug && nextSlug !== product.slug) {
            product.slug = nextSlug;
            slugsFixedCount++;
          }
        }

        ensureProductSpecs(product, product.compatibleWith);
        await product.save();
        updatedCount++;
        revalidatedPaths.add(`/product/${getProductSlug(product as any)}`);
      }
    }

    const report = evaluateProductSeo({
      title: product.title,
      slug: product.slug,
      metaTitle: product.metaTitle,
      metaDescription: product.metaDescription,
      primaryKeyword: product.primaryKeyword,
      keywords: product.keywords,
      imageAlt: product.imageAlt,
      description: product.description,
      specifications: product.specifications,
      brandName: brandLabel,
      brand: product.brand,
      modelNumber: product.modelNumber,
      sku: product.sku,
    });
    if (report.score === report.maxScore) {
      perfectScoreCount++;
    } else {
      belowPerfectProducts.push({
        _id: String(product._id),
        title: product.title,
        score: report.score,
        missingLabels: report.missingLabels,
      });
    }
  }

  const duplicateAlerts = DUPLICATE_BUCKETS.map((bucket) => {
    const matchedItems = products
      .filter((p: any) =>
        bucket.pattern.test(`${p.title || ''} ${p.modelNumber || ''} ${p.sku || ''} ${p.slug || ''}`)
      )
      .map((p: any) => ({
        _id: String(p._id),
        title: p.title,
        slug: getProductSlug(p),
      }));
    return {
      group: bucket.label,
      recommendation: bucket.recommendation,
      count: matchedItems.length,
      items: matchedItems,
    };
  }).filter((d) => d.count > 1 || (d.group.includes('NSAC1') && d.count >= 2));

  return {
    mode,
    totalProducts: products.length,
    matchedCount: matches.length,
    unmatchedCount: unmatched.length,
    typoSlugCount,
    bloatedDescCount,
    updatedCount,
    descriptionsUpdatedCount,
    slugsFixedCount,
    perfectScoreCount,
    belowPerfectCount: belowPerfectProducts.length,
    belowPerfectProducts: belowPerfectProducts.slice(0, 20),
    duplicateAlerts,
    matches,
    unmatched,
    revalidatedPaths: Array.from(revalidatedPaths),
  };
}
