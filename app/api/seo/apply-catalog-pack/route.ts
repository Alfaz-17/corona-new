import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import connectToDatabase from '@/lib/db';
import { Product } from '@/lib/models';
import { getSession } from '@/lib/auth';
import { findCatalogEntryForProduct } from '@/lib/product-seo-catalog-73';
import { buildConciseProductDescription, isLegacyBloatedDescription } from '@/lib/seo-validate';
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
  const cleanBase = slugifyText(baseSlug) || String(excludeId);
  const existing = await Product.findOne({ slug: cleanBase, _id: { $ne: excludeId } }).lean();
  if (!existing) return cleanBase;
  return `${cleanBase}-${String(excludeId).slice(-4)}`;
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const mode: 'preview' | 'apply' = body?.mode === 'apply' ? 'apply' : 'preview';
    const overwriteDescriptions = Boolean(body?.overwriteDescriptions);
    const fixAlaramSlugs = body?.fixAlaramSlugs !== false;

    await connectToDatabase();
    const products = await Product.find({}).populate('category brand');

    const matches: any[] = [];
    const unmatched: any[] = [];
    let typoSlugCount = 0;
    let bloatedDescCount = 0;
    let updatedCount = 0;
    let descriptionsUpdatedCount = 0;
    let slugsFixedCount = 0;
    const revalidatedPaths = new Set<string>();

    for (const product of products) {
      const currentSlug = product.slug || '';
      const hasSlugIssue =
        !currentSlug ||
        isObjectIdString(currentSlug) ||
        currentSlug.toLowerCase().includes('alaram');

      if (hasSlugIssue) typoSlugCount++;
      if (isLegacyBloatedDescription(product.description)) bloatedDescCount++;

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
          product.primaryKeyword = entry.primaryKeyword;
          product.keywords = normalizeKeywordsInput([
            ...(Array.isArray(product.keywords) ? product.keywords : []),
            ...entry.keywords,
          ]);
          product.metaTitle = entry.metaTitle;
          product.metaDescription = entry.metaDescription;

          const currentWordCount = (product.description || '').trim().split(/\s+/).filter(Boolean).length;
          if (overwriteDescriptions || currentWordCount < 35 || isLegacyBloatedDescription(product.description)) {
            if (product.description !== entry.pageContent) {
              product.description = entry.pageContent;
              descriptionsUpdatedCount++;
            }
          }

          if (!product.imageAlt || product.imageAlt.trim().length < 10) {
            product.imageAlt = `${entry.primaryKeyword}${entry.brandName ? ` by ${entry.brandName}` : ''} | Corona Marine Parts`;
          }

          if (!product.compatibleWith && entry.compatibleWith) {
            product.compatibleWith = entry.compatibleWith;
          }

          if (!product.brandName && !product.brand && entry.brandName) {
            product.brandName = entry.brandName;
          }
          if (!product.modelNumber && entry.modelNumber) {
            product.modelNumber = entry.modelNumber;
          }
          if (!product.sku && entry.sku) {
            product.sku = entry.sku;
          }
          if (!product.mpn && (entry.sku || entry.modelNumber)) {
            product.mpn = entry.sku || entry.modelNumber;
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
          let changed = false;
          const currentWordCount = (product.description || '').trim().split(/\s+/).filter(Boolean).length;
          if (currentWordCount < 25 || isLegacyBloatedDescription(product.description)) {
            const nextDesc = buildConciseProductDescription({
              title: product.title,
              brandName: product.brandName || (product.brand as any)?.name,
              modelNumber: product.modelNumber,
              sku: product.sku,
              categoryName: (product.category as any)?.name,
              compatibleWith: product.compatibleWith,
              condition: product.condition,
            });
            if (nextDesc && nextDesc !== product.description) {
              product.description = nextDesc;
              descriptionsUpdatedCount++;
              changed = true;
            }
          }

          if (fixAlaramSlugs && hasSlugIssue) {
            const nextSlug = await resolveUniqueSlug(
              product.title || currentSlug.replace(/alaram/gi, 'alarm'),
              product._id
            );
            if (nextSlug && nextSlug !== product.slug) {
              product.slug = nextSlug;
              slugsFixedCount++;
              changed = true;
            }
          }

          if (changed) {
            await product.save();
            updatedCount++;
            revalidatedPaths.add(`/product/${getProductSlug(product as any)}`);
          }
        }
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

    if (mode === 'apply') {
      revalidatePath('/');
      revalidatePath('/products');
      revalidatePath('/brands');
      revalidatePath('/sitemap.xml');
      revalidatePath('/image-sitemap.xml');
      for (const path of revalidatedPaths) {
        revalidatePath(path);
      }
    }

    return NextResponse.json({
      mode,
      totalProducts: products.length,
      matchedCount: matches.length,
      unmatchedCount: unmatched.length,
      typoSlugCount,
      bloatedDescCount,
      updatedCount,
      descriptionsUpdatedCount,
      slugsFixedCount,
      duplicateAlerts,
      matches,
      unmatched,
    });
  } catch (error: any) {
    console.error('Apply SEO Catalog Pack Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to run SEO catalog pack' },
      { status: 500 }
    );
  }
}
