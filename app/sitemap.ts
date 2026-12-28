import { MetadataRoute } from 'next'
import connectToDatabase from '@/lib/db'
import { Product, Category, Blog, Brand } from '@/lib/models'
import { ALL_CURATED_BRAND_SLUGS, getBrandSeoProfile } from '@/lib/brand-seo'
import { ALL_SEO_CATEGORY_SLUGS, getCategorySeoProfile } from '@/lib/category-seo'
import { EDITORIAL_GUIDES } from '@/lib/editorial-guides'
import { ALL_KONGSBERG_FAMILY_SLUGS } from '@/lib/kongsberg-presets'
import {
  collectProductImageUrls,
  escapeXmlAttr,
  isIndexableImageUrl,
  SITE_URL,
  toAbsoluteImageUrl,
} from '@/lib/site-config'
import { brandToSlug, getBlogSlug, getCategorySlug, getProductSlug, isObjectIdString } from '@/lib/utils'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL
  const DEFAULT_PRIORITY = 1.0
  const withDefaultPriority = (routes: MetadataRoute.Sitemap): MetadataRoute.Sitemap =>
    routes.map((route) => ({ ...route, priority: DEFAULT_PRIORITY }))

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: DEFAULT_PRIORITY,
      images: [`${baseUrl}/hero-desktop.png`, `${baseUrl}/hero-mobile.png`].map(escapeXmlAttr),
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: DEFAULT_PRIORITY,
      images: [escapeXmlAttr(`${baseUrl}/products-hero.png`)],
    },
    { url: `${baseUrl}/stock-list`, lastModified: new Date(), changeFrequency: 'daily', priority: DEFAULT_PRIORITY },
    { url: `${baseUrl}/sell-surplus-spares`, lastModified: new Date(), changeFrequency: 'monthly', priority: DEFAULT_PRIORITY },
    { url: `${baseUrl}/engine-room-automation-solutions`, lastModified: new Date(), changeFrequency: 'weekly', priority: DEFAULT_PRIORITY },
    { url: `${baseUrl}/marine-fire-alarm-panel`, lastModified: new Date(), changeFrequency: 'weekly', priority: DEFAULT_PRIORITY },
    { url: `${baseUrl}/obsolete-marine-automation-parts`, lastModified: new Date(), changeFrequency: 'weekly', priority: DEFAULT_PRIORITY },
    ...ALL_KONGSBERG_FAMILY_SLUGS.map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: DEFAULT_PRIORITY,
    })),
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: DEFAULT_PRIORITY },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: DEFAULT_PRIORITY },
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: DEFAULT_PRIORITY },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: DEFAULT_PRIORITY },
    { url: `${baseUrl}/brands`, lastModified: new Date(), changeFrequency: 'monthly', priority: DEFAULT_PRIORITY },
    { url: `${baseUrl}/warranty-and-testing`, lastModified: new Date(), changeFrequency: 'monthly', priority: DEFAULT_PRIORITY },
    { url: `${baseUrl}/shipping-and-export`, lastModified: new Date(), changeFrequency: 'monthly', priority: DEFAULT_PRIORITY },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date(), changeFrequency: 'yearly', priority: DEFAULT_PRIORITY },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: 'yearly', priority: DEFAULT_PRIORITY },
  ]

  try {
    await connectToDatabase()

    const products = await Product.find(
      { published: { $ne: false } },
      '_id slug title brand brandName modelNumber mpn sku primaryKeyword image images updatedAt'
    )
      .populate('brand', 'name')
      .lean()
    const seenProductUrls = new Set<string>()
    const productRoutes: MetadataRoute.Sitemap = products.reduce<MetadataRoute.Sitemap>((acc, p: any) => {
      const slug = getProductSlug(p)
      if (!slug || isObjectIdString(slug)) return acc
      const url = `${baseUrl}/product/${slug}`
      if (!seenProductUrls.has(url)) {
        seenProductUrls.add(url)
        const images = collectProductImageUrls(p, baseUrl).map(escapeXmlAttr)
        acc.push({
          url,
          lastModified: new Date(p.updatedAt || new Date()),
          changeFrequency: 'weekly' as const,
          priority: DEFAULT_PRIORITY,
          ...(images.length > 0 ? { images } : {}),
        })
      }
      return acc
    }, [])

    const categories = await Category.find({}, '_id name slug image updatedAt').lean()
    const coveredProfileSlugs = new Set<string>()
    const seenUrls = new Set<string>()

    const categoryRoutes: MetadataRoute.Sitemap = []
    for (const c of categories as any[]) {
      const slug = getCategorySlug(c)
      if (!slug || isObjectIdString(slug)) continue
      const profileSlug = getCategorySeoProfile(slug || c.name || '').slug
      const canonicalSlug = !/alaram/i.test(slug) ? slug : profileSlug
      const url = `${baseUrl}/products/${canonicalSlug}`
      if (!seenUrls.has(url)) {
        seenUrls.add(url)
        const catImages = isIndexableImageUrl(c.image)
          ? [escapeXmlAttr(toAbsoluteImageUrl(c.image, baseUrl))]
          : []
        categoryRoutes.push({
          url,
          lastModified: new Date(c.updatedAt || new Date()),
          changeFrequency: 'weekly' as const,
          priority: DEFAULT_PRIORITY,
          ...(catImages.length > 0 ? { images: catImages } : {}),
        })
      }
      coveredProfileSlugs.add(canonicalSlug)
      coveredProfileSlugs.add(profileSlug)
    }

    for (const coreSlug of ALL_SEO_CATEGORY_SLUGS) {
      if (!coveredProfileSlugs.has(coreSlug)) {
        const url = `${baseUrl}/products/${coreSlug}`
        if (!seenUrls.has(url)) {
          seenUrls.add(url)
          categoryRoutes.push({
            url,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: DEFAULT_PRIORITY,
          })
        }
      }
    }

    const blogs = await Blog.find({}, '_id slug title image date updatedAt').lean()
    const seenBlogUrls = new Set<string>()
    const blogRoutes: MetadataRoute.Sitemap = blogs.reduce<MetadataRoute.Sitemap>((acc, b: any) => {
      const slug = getBlogSlug(b)
      if (!slug || isObjectIdString(slug)) return acc
      const url = `${baseUrl}/blog/${slug}`
      if (!seenBlogUrls.has(url)) {
        seenBlogUrls.add(url)
        const blogImages = isIndexableImageUrl(b.image)
          ? [escapeXmlAttr(toAbsoluteImageUrl(b.image, baseUrl))]
          : []
        acc.push({
          url,
          lastModified: new Date(b.date || b.updatedAt || new Date()),
          changeFrequency: 'monthly' as const,
          priority: DEFAULT_PRIORITY,
          ...(blogImages.length > 0 ? { images: blogImages } : {}),
        })
      }
      return acc
    }, [])

    for (const guide of EDITORIAL_GUIDES) {
      const url = `${baseUrl}/blog/${guide.slug}`
      if (!seenBlogUrls.has(url)) {
        seenBlogUrls.add(url)
        blogRoutes.push({
          url,
          lastModified: new Date(guide.date),
          changeFrequency: 'monthly' as const,
          priority: DEFAULT_PRIORITY,
          ...(guide.image ? { images: [escapeXmlAttr(`${baseUrl}${guide.image}`)] } : {}),
        })
      }
    }

    const brandHasLiveStock = (brandSlug: string, brandObj?: any): boolean => {
      const profile = getBrandSeoProfile(brandSlug, brandObj?.name)
      const patterns = profile.matchPatterns
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => (p.length <= 4 ? `\\b${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b` : p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
      const patternRegex = patterns.length > 0 ? new RegExp(patterns.join('|'), 'i') : null

      return (products as any[]).some((p: any) => {
        if (brandObj?._id && String(p.brand?._id || p.brand || '') === String(brandObj._id)) {
          return true
        }
        const pBrandSlug = brandToSlug(p.brandName || p.brand?.name || '')
        if (pBrandSlug && pBrandSlug === brandSlug) return true
        if (!patternRegex) return false
        const haystack = [p.title, p.primaryKeyword, p.modelNumber, p.mpn, p.sku, p.brandName]
          .filter(Boolean)
          .join(' ')
        return patternRegex.test(haystack)
      })
    }

    const brands = await Brand.find({}, 'name slug description updatedAt').lean()
    const seenBrandUrls = new Set<string>()
    const brandRoutes: MetadataRoute.Sitemap = brands.reduce<MetadataRoute.Sitemap>((acc, b: any) => {
      const slug = brandToSlug(b.name || b.slug || '')
      if (!slug) return acc
      if (!brandHasLiveStock(slug, b) && !b.description?.trim()) return acc
      const url = `${baseUrl}/brand/${slug}`
      if (!seenBrandUrls.has(url)) {
        seenBrandUrls.add(url)
        acc.push({
          url,
          lastModified: new Date(b.updatedAt || new Date()),
          changeFrequency: 'monthly' as const,
          priority: DEFAULT_PRIORITY,
        })
      }
      return acc
    }, [])

    for (const curatedSlug of ALL_CURATED_BRAND_SLUGS) {
      if (curatedSlug !== 'kongsberg' && !brandHasLiveStock(curatedSlug)) continue
      const url = `${baseUrl}/brand/${curatedSlug}`
      if (!seenBrandUrls.has(url)) {
        seenBrandUrls.add(url)
        brandRoutes.push({
          url,
          lastModified: new Date(),
          changeFrequency: 'monthly' as const,
          priority: DEFAULT_PRIORITY,
        })
      }
    }

    return withDefaultPriority([
      ...staticRoutes,
      ...categoryRoutes,
      ...productRoutes,
      ...blogRoutes,
      ...brandRoutes,
    ])
  } catch (error) {
    console.error('Sitemap generation error:', error)
    return withDefaultPriority(staticRoutes)
  }
}
