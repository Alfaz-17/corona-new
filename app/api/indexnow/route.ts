import { NextResponse } from 'next/server'
import connectToDatabase from '@/lib/db'
import { Blog, Brand, Category, Product } from '@/lib/models'
import { getSession } from '@/lib/auth'
import { ALL_SEO_CATEGORY_SLUGS, getCategorySeoProfile } from '@/lib/category-seo'
import { ALL_CURATED_BRAND_SLUGS } from '@/lib/brand-seo'
import { EDITORIAL_GUIDES } from '@/lib/editorial-guides'
import { ALL_KONGSBERG_FAMILY_SLUGS } from '@/lib/kongsberg-presets'
import { submitUrlsToIndexNow } from '@/lib/indexnow'
import { SITE_URL } from '@/lib/site-config'
import {
  brandToSlug,
  getBlogSlug,
  getCategorySlug,
  getProductSlug,
  isObjectIdString,
} from '@/lib/utils'

export async function POST(req: Request) {
  return handleIndexNow(req)
}

export async function GET(req: Request) {
  return handleIndexNow(req)
}

async function handleIndexNow(req: Request) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    let customUrls: string[] = []
    try {
      const body = await req.json().catch(() => null)
      if (body && Array.isArray(body.urls)) {
        customUrls = body.urls.filter(
          (u: unknown): u is string =>
            typeof u === 'string' && u.startsWith(SITE_URL)
        )
      }
    } catch {
      // ignore empty JSON body
    }

    const urlSet = new Set<string>(customUrls)

    if (urlSet.size === 0) {
      await connectToDatabase()
      const [products, categories, brands, blogs] = await Promise.all([
        Product.find({ published: { $ne: false } }, '_id slug title brandName modelNumber mpn sku').lean(),
        Category.find({}, '_id name slug').lean(),
        Brand.find({}, 'name slug').lean(),
        Blog.find({}, '_id title slug').lean(),
      ])

      const staticUrls = [
        SITE_URL,
        `${SITE_URL}/products`,
        `${SITE_URL}/stock-list`,
        `${SITE_URL}/sell-surplus-spares`,
        `${SITE_URL}/obsolete-marine-automation-parts`,
        ...ALL_KONGSBERG_FAMILY_SLUGS.map((slug) => `${SITE_URL}/${slug}`),
        ...EDITORIAL_GUIDES.map((g) => `${SITE_URL}/blog/${g.slug}`),
        `${SITE_URL}/brands`,
        `${SITE_URL}/about`,
        `${SITE_URL}/services`,
        `${SITE_URL}/blog`,
        `${SITE_URL}/contact`,
        `${SITE_URL}/warranty-and-testing`,
        `${SITE_URL}/shipping-and-export`,
      ]
      staticUrls.forEach((u) => urlSet.add(u))

      for (const c of categories as any[]) {
        const slug = getCategorySlug(c)
        if (slug && !isObjectIdString(slug)) {
          const canonicalSlug = getCategorySeoProfile(slug || (c as any).name || '').slug
          urlSet.add(`${SITE_URL}/products/${canonicalSlug}`)
        }
      }
      for (const slug of ALL_SEO_CATEGORY_SLUGS) {
        urlSet.add(`${SITE_URL}/products/${slug}`)
      }

      for (const b of brands as any[]) {
        const slug = b.slug || brandToSlug(b.name || '')
        if (slug) urlSet.add(`${SITE_URL}/brand/${slug}`)
      }
      for (const slug of ALL_CURATED_BRAND_SLUGS) {
        urlSet.add(`${SITE_URL}/brand/${slug}`)
      }

      for (const p of products as any[]) {
        const slug = getProductSlug(p)
        if (slug && !isObjectIdString(slug)) {
          urlSet.add(`${SITE_URL}/product/${slug}`)
        }
      }

      for (const b of blogs as any[]) {
        const slug = getBlogSlug(b)
        if (slug && !isObjectIdString(slug)) {
          urlSet.add(`${SITE_URL}/blog/${slug}`)
        }
      }
    }

    const result = await submitUrlsToIndexNow(Array.from(urlSet))
    return NextResponse.json(result)
  } catch (error: any) {
    console.error('IndexNow submission error:', error)
    return NextResponse.json(
      { success: false, error: error?.message || 'IndexNow submission failed' },
      { status: 500 }
    )
  }
}
