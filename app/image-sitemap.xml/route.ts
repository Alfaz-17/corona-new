import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import { Blog, Category, Product } from '@/lib/models'
import { SITE_URL } from '@/lib/site-config'
import { getBlogSlug, getCategorySlug, getProductSlug, isObjectIdString } from '@/lib/utils'

// Image Sitemap - Accessible at: /image-sitemap.xml
// Emits Google-compliant <urlset> with <image:loc> for real uploaded product, category, blog, and hero images.

function isValidSitemapImage(src?: string | null): boolean {
  if (!src || typeof src !== 'string') return false
  const trimmed = src.trim()
  if (!trimmed) return false
  if (trimmed.includes('placeholder')) return false
  return true
}

function toAbsoluteImageUrl(src: string, baseUrl: string): string {
  const trimmed = src.trim()
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed
  }
  return `${baseUrl}${trimmed.startsWith('/') ? '' : '/'}${trimmed}`
}

export async function GET() {
  const baseUrl = SITE_URL

  try {
    await connectDB()
    const [products, categories, blogs] = await Promise.all([
      Product.find({}).populate('category', 'name slug').populate('brand', 'name').lean(),
      Category.find({}, '_id name slug image').lean(),
      Blog.find({}, '_id title slug image').lean(),
    ])

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
`

    // Homepage hero images
    xml += `  <url>
    <loc>${escapeXml(baseUrl)}</loc>
    <image:image><image:loc>${escapeXml(`${baseUrl}/hero-desktop.png`)}</image:loc></image:image>
    <image:image><image:loc>${escapeXml(`${baseUrl}/hero-mobile.png`)}</image:loc></image:image>
  </url>
`

    const seenPageUrls = new Set<string>([baseUrl])

    // Product images (front, nameplate, rear/terminals, gallery)
    for (const product of products as any[]) {
      const slug = getProductSlug(product)
      if (!slug || isObjectIdString(slug)) continue
      const productUrl = `${baseUrl}/product/${slug}`
      if (seenPageUrls.has(productUrl)) continue

      const imageSet = new Set<string>()
      if (isValidSitemapImage(product.image)) {
        imageSet.add(toAbsoluteImageUrl(product.image, baseUrl))
      }
      if (Array.isArray(product.images)) {
        for (const img of product.images) {
          if (isValidSitemapImage(img)) {
            imageSet.add(toAbsoluteImageUrl(img, baseUrl))
          }
        }
      }

      if (imageSet.size > 0) {
        seenPageUrls.add(productUrl)
        xml += `  <url>
    <loc>${escapeXml(productUrl)}</loc>
`
        for (const imgUrl of imageSet) {
          xml += `    <image:image><image:loc>${escapeXml(imgUrl)}</image:loc></image:image>
`
        }
        xml += `  </url>
`
      }
    }

    // Category cover images
    for (const category of categories as any[]) {
      const slug = getCategorySlug(category)
      if (!slug || isObjectIdString(slug) || !isValidSitemapImage(category.image)) continue
      const catUrl = `${baseUrl}/products/${slug}`
      if (seenPageUrls.has(catUrl)) continue
      seenPageUrls.add(catUrl)

      xml += `  <url>
    <loc>${escapeXml(catUrl)}</loc>
    <image:image><image:loc>${escapeXml(toAbsoluteImageUrl(category.image, baseUrl))}</image:loc></image:image>
  </url>
`
    }

    // Blog article images
    for (const blog of blogs as any[]) {
      const slug = getBlogSlug(blog)
      if (!slug || isObjectIdString(slug) || !isValidSitemapImage(blog.image)) continue
      const blogUrl = `${baseUrl}/blog/${slug}`
      if (seenPageUrls.has(blogUrl)) continue
      seenPageUrls.add(blogUrl)

      xml += `  <url>
    <loc>${escapeXml(blogUrl)}</loc>
    <image:image><image:loc>${escapeXml(toAbsoluteImageUrl(blog.image, baseUrl))}</image:loc></image:image>
  </url>
`
    }

    xml += `</urlset>`

    return new NextResponse(xml, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    })
  } catch (error) {
    console.error('Image sitemap generation error:', error)
    return new NextResponse(
      `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"></urlset>`,
      { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
    )
  }
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}
