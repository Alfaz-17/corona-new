import connectToDatabase from '@/lib/db';
import { Blog, Brand, Category, Product } from '@/lib/models';
import { CategorySeoProfile, getCategorySeoProfile, isKnownCategorySeoSlug } from '@/lib/category-seo';
import { getBrandSeoProfile } from '@/lib/brand-seo';
import { EDITORIAL_GUIDES, getEditorialGuideBySlug } from '@/lib/editorial-guides';
import {
  brandToSlug,
  getBlogSlug,
  getCategorySlug,
  getProductSlug,
  isObjectIdString,
  slugifyText,
} from '@/lib/utils';

function serialize<T>(data: T): T {
  return JSON.parse(JSON.stringify(data));
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const PUBLIC_PRODUCT_FILTER = { published: { $ne: false } };

// Keep list payloads light so RSC HTML avoids embedding full descriptions/FAQs/reviews/keywords/all gallery images on archive pages
const PRODUCT_LIST_PROJECTION: Record<string, any> = {
  _id: 1,
  title: 1,
  slug: 1,
  summary: 1,
  category: 1,
  brand: 1,
  brandName: 1,
  modelNumber: 1,
  mpn: 1,
  sku: 1,
  alternatePartNumbers: 1,
  compatibleWith: 1,
  condition: 1,
  availability: 1,
  image: 1,
  images: { $slice: 1 },
  imageAlt: 1,
  primaryKeyword: 1,
};

const PRODUCT_HUB_PROJECTION: Record<string, any> = {
  ...PRODUCT_LIST_PROJECTION,
  keywords: 1,
};

export async function getCategories() {
  try {
    await connectToDatabase();
    const categories = await Category.find({}).sort({ name: 1 }).lean();
    return serialize(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export async function getCategoryBySlugOrId(slugOrId: string) {
  try {
    await connectToDatabase();
    const decoded = decodeURIComponent(slugOrId);
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(decoded);
    const category = isObjectId
      ? await Category.findById(decoded).lean()
      : await Category.findOne({ slug: decoded }).lean();
    if (category) return serialize(category);

    const allCategories = await Category.find({}).lean();
    const targetSlugLower = decoded.toLowerCase().trim();
    const targetIsKnownProfile = isKnownCategorySeoSlug(targetSlugLower);
    const targetProfileSlug = targetIsKnownProfile
      ? getCategorySeoProfile(targetSlugLower).slug
      : targetSlugLower;

    const matched = allCategories.find((c: any) => {
      const catSlug = c.slug?.toLowerCase().trim() || '';
      const catNameSlug = c.name?.toLowerCase().replace(/\s+/g, '-').trim() || '';
      const resolvedCatSlug = getCategorySlug(c);
      if (
        catSlug === targetSlugLower ||
        catNameSlug === targetSlugLower ||
        resolvedCatSlug === targetSlugLower
      ) {
        return true;
      }
      if (!targetIsKnownProfile) return false;
      const catKey = catSlug || catNameSlug || c.name?.trim() || '';
      return Boolean(catKey && getCategorySeoProfile(catKey).slug === targetProfileSlug);
    });
    return matched ? serialize(matched) : null;
  } catch (error) {
    console.error('Error fetching category:', error);
    return null;
  }
}

export async function getProducts(options?: {
  categoryId?: string;
  featured?: boolean;
  limit?: number;
  includeDrafts?: boolean;
  full?: boolean;
  includeKeywords?: boolean;
}) {
  try {
    await connectToDatabase();
    const query: Record<string, any> = options?.includeDrafts ? {} : { ...PUBLIC_PRODUCT_FILTER };
    if (options?.categoryId) query.category = options.categoryId;
    if (options?.featured) query.featured = true;

    let cursor = Product.find(query)
      .select(options?.full ? {} : options?.includeKeywords ? PRODUCT_HUB_PROJECTION : PRODUCT_LIST_PROJECTION)
      .populate('category', 'name slug')
      .populate('brand', 'name slug')
      .sort({ createdAt: -1 });

    if (options?.limit) {
      cursor = cursor.limit(options.limit);
    }

    const products = await cursor.lean();
    return serialize(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export async function getFeaturedProductsOrLatest(limit = 8) {
  const featured = await getProducts({ featured: true, limit });
  if (featured.length > 0) return featured;
  return getProducts({ limit });
}

export async function getProductsForCategory(categoryObj: any, seoProfile: CategorySeoProfile) {
  try {
    const merged: any[] = [];
    const seenIds = new Set<string>();

    if (categoryObj?._id) {
      await connectToDatabase();
      const children = await Category.find({ parentCategory: categoryObj._id }).select('_id').lean();
      const categoryIds = [categoryObj._id, ...children.map((child: any) => child._id)];
      const explicitProducts = await Product.find({
        ...PUBLIC_PRODUCT_FILTER, $or: [
          { category: { $in: categoryIds } },
          { relatedCategories: { $in: categoryIds } },
        ],
      }).select(PRODUCT_LIST_PROJECTION)
        .populate('category', 'name slug')
        .populate('brand', 'name slug')
        .sort({ createdAt: -1 }).lean();
      for (const p of serialize(explicitProducts) as any[]) {
        const id = String(p._id);
        if (!seenIds.has(id)) {
          seenIds.add(id);
          merged.push(p);
        }
      }
    }

    if (seoProfile.matchPatterns && seoProfile.matchPatterns.length > 0) {
      await connectToDatabase();
      const pattern = new RegExp(
        seoProfile.matchPatterns
          .map((p) => {
            const trimmed = p.trim();
            return trimmed.length <= 4 ? `\\b${escapeRegex(trimmed)}\\b` : escapeRegex(trimmed);
          })
          .join('|'),
        'i'
      );
      const matched = await Product.find({
        ...PUBLIC_PRODUCT_FILTER,
        $or: [
          { title: { $regex: pattern } },
          { primaryKeyword: { $regex: pattern } },
          { keywords: { $in: [pattern] } },
          { modelNumber: { $regex: pattern } },
          { sku: { $regex: pattern } },
          { summary: { $regex: pattern } },
          { description: { $regex: pattern } },
        ],
      })
        .select(PRODUCT_LIST_PROJECTION)
        .populate('category', 'name slug')
        .populate('brand', 'name slug')
        .sort({ createdAt: -1 })
        .lean();

      for (const p of serialize(matched) as any[]) {
        const id = String(p._id);
        if (!seenIds.has(id)) {
          seenIds.add(id);
          merged.push(p);
        }
      }
    }

    return merged;
  } catch (error) {
    console.error('Error fetching products for category view:', error);
    return [];
  }
}

function hashSlug(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function sortBySlugAsc(items: any[]): any[] {
  return [...items].sort((a, b) =>
    getProductSlug(a).localeCompare(getProductSlug(b))
  );
}

export async function getRelatedProducts(product: any, limit = 4) {
  try {
    if (!product) return [];
    const results: any[] = [];
    const myId = String(product._id);
    const mySlug = getProductSlug(product) || myId;
    const seenIds = new Set<string>([myId]);

    const allPublished = sortBySlugAsc(await getProducts());
    const catId = product.category?._id ? String(product.category._id) : String(product.category || '');
    const brandName = (product.brandName || product.brand?.name || '').trim().toLowerCase();
    const brandSlug = brandName ? brandToSlug(brandName) : '';

    // 1. Prioritize same-brand peers (within or across categories) so brand families like Kongsberg RCU/RIO link together cleanly
    if (brandSlug) {
      const sameBrandPeers = allPublished.filter((p) => {
        if (seenIds.has(String(p._id))) return false;
        const pBrand = (p.brandName || p.brand?.name || '').trim();
        return Boolean(pBrand && brandToSlug(pBrand) === brandSlug);
      });
      const startIdx = sameBrandPeers.length > 0 ? hashSlug(mySlug) % sameBrandPeers.length : 0;
      for (let offset = 0; offset < sameBrandPeers.length && results.length < Math.min(limit, 3); offset += 1) {
        const candidate = sameBrandPeers[(startIdx + offset) % sameBrandPeers.length];
        if (!seenIds.has(String(candidate._id))) {
          seenIds.add(String(candidate._id));
          results.push(candidate);
        }
      }
    }

    // 2. Deterministic circular ring over same-category products sorted by slug so every product receives inbound links
    if (catId && results.length < limit) {
      const sameCategory = allPublished.filter((p) => {
        const pCatId = p.category?._id ? String(p.category._id) : String(p.category || '');
        return pCatId === catId;
      });
      const myIdx = sameCategory.findIndex((p) => String(p._id) === myId);
      const startIdx = myIdx >= 0 ? myIdx + 1 : hashSlug(mySlug);
      for (let offset = 0; offset < sameCategory.length && results.length < limit; offset += 1) {
        const candidate = sameCategory[(startIdx + offset) % sameCategory.length];
        if (!seenIds.has(String(candidate._id))) {
          seenIds.add(String(candidate._id));
          results.push(candidate);
        }
      }
    }

    // 3. Same-brand peers within or across categories rotated by slug hash
    if (brandSlug && results.length < limit) {
      const sameBrand = allPublished.filter((p) => {
        if (seenIds.has(String(p._id))) return false;
        const pBrand = (p.brandName || p.brand?.name || '').trim();
        return Boolean(pBrand && brandToSlug(pBrand) === brandSlug);
      });
      const startIdx = hashSlug(mySlug);
      for (let offset = 0; offset < sameBrand.length && results.length < limit; offset += 1) {
        const candidate = sameBrand[(startIdx + offset) % sameBrand.length];
        if (!seenIds.has(String(candidate._id))) {
          seenIds.add(String(candidate._id));
          results.push(candidate);
        }
      }
    }

    // 4. Slug-hash rotated fallback across remaining live inventory (spreads inbound links instead of repeating top-4)
    if (results.length < limit && allPublished.length > 0) {
      const startIdx = hashSlug(mySlug) % allPublished.length;
      for (let offset = 0; offset < allPublished.length && results.length < limit; offset += 1) {
        const candidate = allPublished[(startIdx + offset) % allPublished.length];
        if (!seenIds.has(String(candidate._id))) {
          seenIds.add(String(candidate._id));
          results.push(candidate);
        }
      }
    }

    return results;
  } catch (error) {
    console.error('Error fetching related products:', error);
    return [];
  }
}

export async function getProductBySlugOrId(slugOrId: string) {
  try {
    await connectToDatabase();
    const decoded = decodeURIComponent(slugOrId).trim();
    if (isObjectIdString(decoded)) {
      const byId = await Product.findOne({ _id: decoded, ...PUBLIC_PRODUCT_FILTER }).populate('category brand').lean();
      return byId ? serialize(byId) : null;
    }

    const candidateSlugs = Array.from(new Set([
      decoded,
      decoded.replace(/alaram/gi, 'alarm'),
      decoded.replace(/alarm/gi, 'alaram'),
    ]));

    const bySlug = await Product.findOne({ slug: { $in: candidateSlugs }, ...PUBLIC_PRODUCT_FILTER }).populate('category brand').lean();
    if (bySlug) return serialize(bySlug);

    // Fallback for products not yet migrated with a persisted DB slug
    const normalizedTarget = slugifyText(decoded);
    const allProducts = await Product.find(PUBLIC_PRODUCT_FILTER).populate('category brand').lean();
    const matched = allProducts.find(
      (p: any) =>
        getProductSlug(p) === normalizedTarget ||
        slugifyText(p.title || '') === normalizedTarget
    );
    return matched ? serialize(matched) : null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export async function getBrands() {
  try {
    await connectToDatabase();
    const brands = await Brand.find({}).sort({ name: 1 }).lean();
    return serialize(brands);
  } catch (error) {
    console.error('Error fetching brands:', error);
    return [];
  }
}

export async function getBrandInfoAndProducts(brandParam: string) {
  try {
    await connectToDatabase();
    const decoded = decodeURIComponent(brandParam).trim();
    const normalizedSlug = brandToSlug(decoded);
    const normalizedWords = normalizedSlug.replace(/-/g, ' ');
    const brands = await Brand.find({}).lean();

    const targetBrand = brands.find((b: any) => {
      const bName = (b.name || '').trim();
      return (
        b._id.toString() === brandParam ||
        bName.toLowerCase() === decoded.toLowerCase() ||
        brandToSlug(bName) === normalizedSlug ||
        bName.toLowerCase() === normalizedWords
      );
    });

    const brandProfile = getBrandSeoProfile(normalizedSlug, (targetBrand as any)?.name);

    const candidateNames = new Set<string>([
      normalizedWords,
      decoded.replace(/-/g, ' '),
      brandProfile.name,
    ]);
    if (targetBrand && (targetBrand as any).name) {
      candidateNames.add((targetBrand as any).name.trim());
    }
    if (normalizedSlug === 'schneider-electric') candidateNames.add('schinder electric');
    if (normalizedSlug === 'mitsubishi-electric') candidateNames.add('mitsubishi eletric');

    const orConditions: Record<string, any>[] = Array.from(candidateNames)
      .filter(Boolean)
      .map((name) => ({
        brandName: new RegExp(`^\\s*${escapeRegex(name)}\\s*$`, 'i'),
      }));

    if (targetBrand) {
      orConditions.push({ brand: (targetBrand as any)._id });
    }

    // Match products mentioning the manufacturer or signature model families in title, SKU, model, or keywords
    const regexSources = brandProfile.matchPatterns
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => (p.length <= 4 ? `\\b${escapeRegex(p)}\\b` : escapeRegex(p)));

    if (regexSources.length > 0) {
      const patternRegex = new RegExp(regexSources.join('|'), 'i');
      orConditions.push(
        { title: { $regex: patternRegex } },
        { primaryKeyword: { $regex: patternRegex } },
        { keywords: { $in: [patternRegex] } },
        { modelNumber: { $regex: patternRegex } },
        { sku: { $regex: patternRegex } },
        { brandName: { $regex: patternRegex } }
      );
    }

    const products = await Product.find({ ...PUBLIC_PRODUCT_FILTER, $or: orConditions })
      .select(PRODUCT_LIST_PROJECTION)
      .populate('category', 'name slug')
      .populate('brand', 'name slug')
      .sort({ createdAt: -1 })
      .lean();

    return {
      brandInfo: targetBrand ? serialize(targetBrand) : null,
      products: serialize(products),
    };
  } catch (error) {
    console.error('Error fetching brand products:', error);
    return { brandInfo: null, products: [] };
  }
}

export async function getBlogs() {
  try {
    await connectToDatabase();
    const dbBlogs = serialize(await Blog.find({}).sort({ date: -1 }).lean()) as any[];
    const seenSlugs = new Set(dbBlogs.map((b) => getBlogSlug(b).toLowerCase()));
    const staticGuides = EDITORIAL_GUIDES.filter(
      (g) => !seenSlugs.has(g.slug.toLowerCase())
    );
    return [...dbBlogs, ...staticGuides].sort(
      (a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime()
    );
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return EDITORIAL_GUIDES;
  }
}

export async function getBlogBySlugOrId(slugOrId: string) {
  try {
    await connectToDatabase();
    const decoded = decodeURIComponent(slugOrId).trim();
    if (isObjectIdString(decoded)) {
      const byId = await Blog.findById(decoded).lean();
      return byId ? serialize(byId) : (getEditorialGuideBySlug(decoded) || null);
    }

    const bySlug = await Blog.findOne({ slug: decoded }).lean();
    if (bySlug) return serialize(bySlug);

    const normalizedTarget = slugifyText(decoded);
    const allBlogs = await Blog.find({}).lean();
    const matched = allBlogs.find(
      (b: any) =>
        getBlogSlug(b) === normalizedTarget ||
        slugifyText(b.title || '') === normalizedTarget
    );
    if (matched) return serialize(matched);
    return getEditorialGuideBySlug(decoded) || null;
  } catch (error) {
    console.error('Error fetching blog:', error);
    return getEditorialGuideBySlug(slugOrId) || null;
  }
}
