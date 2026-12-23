import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import { Product } from '@/lib/models'
import {
  collectProductImageUrls,
  escapeXmlAttr,
  SITE_URL,
} from '@/lib/site-config'
import { getProductSlug, isObjectIdString } from '@/lib/utils'

export async function GET() {
  const baseUrl = SITE_URL

  try {
    await connectDB()
    const products = await Product.find({ published: { $ne: false } }).populate('category').populate('brand').lean()

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Corona Marine Parts - Marine Spare Parts</title>
    <link>${baseUrl}</link>
    <description>Marine spare parts, automation systems, and ship machinery from Alang Shipyard, India.</description>
`

    for (const product of products) {
      const p = product as any
      // Google Merchant Center requires a valid price > 0 on every product feed item
      if (typeof p.price !== 'number' || p.price <= 0) continue

      const slug = getProductSlug(p)
      if (!slug || isObjectIdString(slug)) continue

      const brandName = p.brandName || p.brand?.name || 'Corona Marine Parts'
      const categoryName = p.category?.name || 'Marine Equipment'
      const images = collectProductImageUrls(p, baseUrl)
      if (images.length === 0) continue

      const description = p.description
        ? escapeXmlAttr(p.description.substring(0, 5000))
        : escapeXmlAttr(`${p.title} - ${categoryName} supplied by Corona Marine Parts from Alang, India.`)

      let availability = 'in_stock'
      if (p.availability === 'out-of-stock') availability = 'out_of_stock'
      else if (p.availability === 'on-demand') availability = 'preorder'

      const condition =
        p.condition === 'new' || p.condition === 'unused'
          ? 'new'
          : p.condition === 'used'
            ? 'used'
            : 'refurbished'

      xml += `    <item>
      <g:id>${escapeXmlAttr(p._id.toString())}</g:id>
      <g:title>${escapeXmlAttr(p.title)}</g:title>
      <g:description>${description}</g:description>
      <g:link>${baseUrl}/product/${slug}</g:link>
      <g:image_link>${escapeXmlAttr(images[0])}</g:image_link>
`
      for (const additionalImg of images.slice(1, 11)) {
        xml += `      <g:additional_image_link>${escapeXmlAttr(additionalImg)}</g:additional_image_link>
`
      }

      xml += `      <g:availability>${availability}</g:availability>
      <g:condition>${condition}</g:condition>
      <g:brand>${escapeXmlAttr(brandName)}</g:brand>
      <g:product_type>${escapeXmlAttr(categoryName)} &gt; Marine Spare Parts</g:product_type>
      <g:google_product_category>Vehicle Parts &amp; Accessories &gt; Watercraft Parts &amp; Accessories</g:google_product_category>
      <g:price>${p.price.toFixed(2)} USD</g:price>
`

      const mpnValue = p.mpn || p.modelNumber || p.sku
      if (mpnValue) {
        xml += `      <g:mpn>${escapeXmlAttr(mpnValue)}</g:mpn>
`
      }

      xml += `      <g:identifier_exists>false</g:identifier_exists>
    </item>
`
    }

    xml += `  </channel>
</rss>`

    return new NextResponse(xml, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    })
  } catch (error) {
    console.error('Google Merchant feed error:', error)
    return new NextResponse(
      `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Error</title></channel></rss>`,
      { status: 500, headers: { 'Content-Type': 'application/xml' } }
    )
  }
}
