import { MetadataRoute } from 'next'
import connectToDatabase from '@/lib/db'
import { Product, Category, Blog, Brand } from '@/lib/models'
import { ALL_CURATED_BRAND_SLUGS } from '@/lib/brand-seo'
import { ALL_SEO_CATEGORY_SLUGS, getCategorySeoProfile } from '@/lib/category-seo'
import { SITE_URL } from '@/lib/site-config'
import { brandToSlug, getBlogSlug, getCategorySlug, getProductSlug, isObjectIdString } from '@/lib/utils'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/products`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/brands`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/warranty-and-testing`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/shipping-and-export`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ]

  try {
    await connectToDatabase()

    const products = await Product.find({}, '_id slug title brandName modelNumber updatedAt').lean()
    const seenProductUrls = new Set<string>()
    const productRoutes: MetadataRoute.Sitemap = products.reduce<MetadataRoute.Sitemap>((acc, p: any) => {
      const slug = getProductSlug(p)
      if (!slug || isObjectIdString(slug)) return acc
      const url = `${baseUrl}/product/${slug}`
      if (!seenProductUrls.has(url)) {
        seenProductUrls.add(url)
        acc.push({
          url,
          lastModified: new Date(p.updatedAt || new Date()),
          changeFrequency: 'weekly' as const,
          priority: 0.85,
        })
      }
      return acc
    }, [])

    const categories = await Category.find({}, '_id name slug updatedAt').lean()
    const coveredProfileSlugs = new Set<string>()
    const seenUrls = new Set<string>()

    const categoryRoutes: MetadataRoute.Sitemap = []
    for (const c of categories as any[]) {
      const slug = getCategorySlug(c)
      if (!slug || isObjectIdString(slug)) continue
      const url = `${baseUrl}/products/${slug}`
      if (!seenUrls.has(url)) {
        seenUrls.add(url)
        categoryRoutes.push({
          url,
          lastModified: new Date(c.updatedAt || new Date()),
          changeFrequency: 'weekly' as const,
          priority: 0.88,
        })
      }
      coveredProfileSlugs.add(getCategorySeoProfile(slug || c.name || '').slug)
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
            priority: 0.88,
          })
        }
      }
    }

    const blogs = await Blog.find({}, '_id slug title date updatedAt').lean()
    const seenBlogUrls = new Set<string>()
    const blogRoutes: MetadataRoute.Sitemap = blogs.reduce<MetadataRoute.Sitemap>((acc, b: any) => {
      const slug = getBlogSlug(b)
      if (!slug || isObjectIdString(slug)) return acc
      const url = `${baseUrl}/blog/${slug}`
      if (!seenBlogUrls.has(url)) {
        seenBlogUrls.add(url)
        acc.push({
          url,
          lastModified: new Date(b.date || b.updatedAt || new Date()),
          changeFrequency: 'monthly' as const,
          priority: 0.65,
        })
      }
      return acc
    }, [])

    const brands = await Brand.find({}, 'name slug updatedAt').lean()
    const seenBrandUrls = new Set<string>()
    const brandRoutes: MetadataRoute.Sitemap = brands.reduce<MetadataRoute.Sitemap>((acc, b: any) => {
      const slug = b.slug || brandToSlug(b.name || '')
      if (!slug) return acc
      const url = `${baseUrl}/brand/${slug}`
      if (!seenBrandUrls.has(url)) {
        seenBrandUrls.add(url)
        acc.push({
          url,
          lastModified: new Date(b.updatedAt || new Date()),
          changeFrequency: 'monthly' as const,
          priority: 0.7,
        })
      }
      return acc
    }, [])

    for (const curatedSlug of ALL_CURATED_BRAND_SLUGS) {
      const url = `${baseUrl}/brand/${curatedSlug}`
      if (!seenBrandUrls.has(url)) {
        seenBrandUrls.add(url)
        brandRoutes.push({
          url,
          lastModified: new Date(),
          changeFrequency: 'monthly' as const,
          priority: 0.7,
        })
      }
    }

    return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...blogRoutes, ...brandRoutes]
  } catch (error) {
    console.error('Sitemap generation error:', error)
    return staticRoutes
  }
}
