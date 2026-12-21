import { NextResponse } from 'next/server'
import connectToDatabase from '@/lib/db'
import { Blog, Brand, Category, Product } from '@/lib/models'
import { getSession } from '@/lib/auth'
import { ALL_SEO_CATEGORY_SLUGS } from '@/lib/category-seo'
import { ALL_CURATED_BRAND_SLUGS } from '@/lib/brand-seo'
import { SITE_URL } from '@/lib/site-config'
import {
  brandToSlug,
  getBlogSlug,
  getCategorySlug,
  getProductSlug,
  isObjectIdString,
} from '@/lib/utils'

const INDEXNOW_KEY = 'a4f8c2d91e7b4a339d108c5f2e6b1a94'
const HOST = new URL(SITE_URL).hostname
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`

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
        Product.find({}, '_id slug title brandName modelNumber').lean(),
        Category.find({}, '_id name slug').lean(),
        Brand.find({}, 'name slug').lean(),
        Blog.find({}, '_id title slug').lean(),
      ])

      const staticUrls = [
        SITE_URL,
        `${SITE_URL}/products`,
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
          urlSet.add(`${SITE_URL}/products/${slug}`)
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

    const urlList = Array.from(urlSet).slice(0, 10000)

    const payload = {
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }

    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    })

    return NextResponse.json({
      success: res.ok || res.status === 200 || res.status === 202,
      status: res.status,
      submittedUrlsCount: urlList.length,
      sampleUrls: urlList.slice(0, 5),
    })
  } catch (error: any) {
    console.error('IndexNow submission error:', error)
    return NextResponse.json(
      { success: false, error: error?.message || 'IndexNow submission failed' },
      { status: 500 }
    )
  }
}
