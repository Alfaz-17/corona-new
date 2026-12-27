import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import { Blog, Category, Product } from '@/lib/models'
import {
  collectProductImageUrls,
  escapeXmlAttr,
  getProductAngleAlt,
  isIndexableImageUrl,
  SITE_URL,
  toAbsoluteImageUrl,
} from '@/lib/site-config'
import { getCategorySeoProfile } from '@/lib/category-seo'
import { getBlogSlug, getCategorySlug, getProductSlug, isObjectIdString } from '@/lib/utils'

// Image Sitemap - Accessible at: /image-sitemap.xml
// Emits Google-compliant <urlset> with <image:loc> for real uploaded product, category, blog, and hero images.

export async function GET() {
  const baseUrl = SITE_URL
  const DEFAULT_PRIORITY = '1.0'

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
    <priority>${DEFAULT_PRIORITY}</priority>
    <image:image>
      <image:loc>${escapeXmlAttr(`${baseUrl}/hero-desktop.png`)}</image:loc>
      <image:title>${escapeXmlAttr('Corona Marine Parts - Marine Automation & Ship Spare Parts Supplier India')}</image:title>
    </image:image>
    <image:image>
      <image:loc>${escapeXmlAttr(`${baseUrl}/hero-mobile.png`)}</image:loc>
      <image:title>${escapeXmlAttr('Corona Marine Parts - Alang Ship Automation & Electronics Inventory')}</image:title>
    </image:image>
  </url>
`

    const seenPageUrls = new Set<string>([baseUrl])

    // Product images (front, nameplate, rear/terminals, gallery) with descriptive title/caption
    for (const product of products as any[]) {
      const slug = getProductSlug(product)
      if (!slug || isObjectIdString(slug)) continue
      const productUrl = `${baseUrl}/product/${slug}`
      if (seenPageUrls.has(productUrl)) continue

      const imageUrls = collectProductImageUrls(product, baseUrl)

      if (imageUrls.length > 0) {
        seenPageUrls.add(productUrl)
        const cleanSummary = product.summary
          ? String(product.summary).trim().slice(0, 180)
          : `${product.title} supplied from Alang, India with 24h dispatch to every port and 30-day return.`
        xml += `  <url>
    <loc>${escapeXmlAttr(productUrl)}</loc>
    <priority>${DEFAULT_PRIORITY}</priority>
`
        imageUrls.forEach((imgUrl, idx) => {
          const angleAlt = getProductAngleAlt(product, idx)
          xml += `    <image:image>
      <image:loc>${escapeXmlAttr(imgUrl)}</image:loc>
      <image:title>${escapeXmlAttr(angleAlt)}</image:title>
      <image:caption>${escapeXmlAttr(`${angleAlt} — ${cleanSummary}`)}</image:caption>
    </image:image>
`
        })
        xml += `  </url>
`
      }
    }

    // Category cover images
    for (const category of categories as any[]) {
      const rawSlug = getCategorySlug(category)
      if (!rawSlug || isObjectIdString(rawSlug) || !isIndexableImageUrl(category.image)) continue
      const profile = getCategorySeoProfile(rawSlug || category.name || '', category.name)
      const canonicalSlug = !/alaram/i.test(rawSlug) ? rawSlug : profile.slug
      const catUrl = `${baseUrl}/products/${canonicalSlug}`
      if (seenPageUrls.has(catUrl)) continue
      seenPageUrls.add(catUrl)

      xml += `  <url>
    <loc>${escapeXmlAttr(catUrl)}</loc>
    <priority>${DEFAULT_PRIORITY}</priority>
    <image:image>
      <image:loc>${escapeXmlAttr(toAbsoluteImageUrl(category.image, baseUrl))}</image:loc>
      <image:title>${escapeXmlAttr(`${profile.name} - Corona Marine Parts`)}</image:title>
    </image:image>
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
    <priority>${DEFAULT_PRIORITY}</priority>
    <image:image>
      <image:loc>${escapeXmlAttr(toAbsoluteImageUrl(blog.image, baseUrl))}</image:loc>
      <image:title>${escapeXmlAttr(blog.title || 'Marine Engineering Guide')}</image:title>
    </image:image>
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
