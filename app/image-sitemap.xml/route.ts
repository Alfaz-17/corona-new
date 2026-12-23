import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import { Blog, Category, Product } from '@/lib/models'
import {
  collectProductImageUrls,
  escapeXmlAttr,
  isIndexableImageUrl,
  SITE_URL,
  toAbsoluteImageUrl,
} from '@/lib/site-config'
import { getBlogSlug, getCategorySlug, getProductSlug, isObjectIdString } from '@/lib/utils'

// Image Sitemap - Accessible at: /image-sitemap.xml
// Emits Google-compliant <urlset> with <image:loc> for real uploaded product, category, blog, and hero images.

export async function GET() {
  const baseUrl = SITE_URL

  try {
    await connectDB()
    const [products, categories, blogs] = await Promise.all([
      Product.find({ published: { $ne: false } }).populate('category', 'name slug').populate('brand', 'name').lean(),
      Category.find({}, '_id name slug image').lean(),
      Blog.find({}, '_id title slug image').lean(),
    ])

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
`

    // Homepage hero images
    xml += `  <url>
    <loc>${escapeXmlAttr(baseUrl)}</loc>
    <image:image><image:loc>${escapeXmlAttr(`${baseUrl}/hero-desktop.png`)}</image:loc></image:image>
    <image:image><image:loc>${escapeXmlAttr(`${baseUrl}/hero-mobile.png`)}</image:loc></image:image>
  </url>
`

    const seenPageUrls = new Set<string>([baseUrl])

    // Product images (front, nameplate, rear/terminals, gallery)
    for (const product of products as any[]) {
      const slug = getProductSlug(product)
      if (!slug || isObjectIdString(slug)) continue
      const productUrl = `${baseUrl}/product/${slug}`
      if (seenPageUrls.has(productUrl)) continue

      const imageUrls = collectProductImageUrls(product, baseUrl)

      if (imageUrls.length > 0) {
        seenPageUrls.add(productUrl)
        xml += `  <url>
    <loc>${escapeXmlAttr(productUrl)}</loc>
`
        for (const imgUrl of imageUrls) {
          xml += `    <image:image><image:loc>${escapeXmlAttr(imgUrl)}</image:loc></image:image>
`
        }
        xml += `  </url>
`
      }
    }

    // Category cover images
    for (const category of categories as any[]) {
      const slug = getCategorySlug(category)
      if (!slug || isObjectIdString(slug) || !isIndexableImageUrl(category.image)) continue
      const catUrl = `${baseUrl}/products/${slug}`
      if (seenPageUrls.has(catUrl)) continue
      seenPageUrls.add(catUrl)

      xml += `  <url>
    <loc>${escapeXmlAttr(catUrl)}</loc>
    <image:image><image:loc>${escapeXmlAttr(toAbsoluteImageUrl(category.image, baseUrl))}</image:loc></image:image>
  </url>
`
    }

    // Blog article images
    for (const blog of blogs as any[]) {
      const slug = getBlogSlug(blog)
      if (!slug || isObjectIdString(slug) || !isIndexableImageUrl(blog.image)) continue
      const blogUrl = `${baseUrl}/blog/${slug}`
      if (seenPageUrls.has(blogUrl)) continue
      seenPageUrls.add(blogUrl)

      xml += `  <url>
    <loc>${escapeXmlAttr(blogUrl)}</loc>
    <image:image><image:loc>${escapeXmlAttr(toAbsoluteImageUrl(blog.image, baseUrl))}</image:loc></image:image>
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
