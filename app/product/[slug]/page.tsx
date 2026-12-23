import { Metadata } from 'next'
import { permanentRedirect } from 'next/navigation'
import ProductDetailContent from './product-detail-content'
import ProductStructuredData from '@/components/seo/product-structured-data'
import { getProductBySlugOrId, getProducts, getRelatedProducts } from '@/lib/catalog-data'
import { getProductAngleAlt, getProductSeoImageUrls, SITE_URL } from '@/lib/site-config'
import { getProductSlug, isObjectIdString, normalizeKeywordsInput } from '@/lib/utils'

export const revalidate = 3600

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params

  try {
    const product = await getProductBySlugOrId(slug)

    if (!product) {
      const readableTitle = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
      return {
        title: `${readableTitle} | Marine Spare Parts`,
        description: `${readableTitle} marine spare parts from Alang, India with worldwide shipping. Contact Corona Marine Parts to request availability and a quote.`,
        keywords: [readableTitle, 'marine spare parts', 'ship automation spares', 'Alang India', 'Corona Marine Parts'],
      }
    }

    const canonicalSlug = getProductSlug(product)
    const brandName = product.brandName || (product.brand?.name) || ''
    const categoryName = product.category?.name || 'Marine Equipment'
    const partCode = (product.mpn || product.sku || '').trim()
    const conditionLabel =
      product.condition === 'new'
        ? 'New'
        : product.condition === 'unused'
          ? 'Unused'
          : product.condition === 'used'
            ? 'Used'
            : 'Reconditioned'

    const rawTitleParts = [
      brandName && !product.title.toLowerCase().includes(brandName.toLowerCase()) ? brandName : '',
      product.title,
      partCode && !product.title.toLowerCase().includes(partCode.toLowerCase()) ? partCode : '',
    ]
      .filter(Boolean)
      .join(' ')
      .trim()

    const defaultTitle =
      rawTitleParts.length <= 44
        ? `${rawTitleParts} | Corona Marine`
        : rawTitleParts

    const baseTitle = product.metaTitle?.trim()
      ? product.metaTitle.trim()
      : defaultTitle

    // Keep meta titles around 50-60 chars: do not re-append site template when long or already customized
    const title =
      product.metaTitle?.trim() ||
      baseTitle.toLowerCase().includes('corona marine') ||
      baseTitle.length > 44
        ? { absolute: baseTitle }
        : baseTitle

    const unitCodeSuffix =
      partCode && partCode.toLowerCase() !== (product.modelNumber || '').trim().toLowerCase()
        ? ` (${partCode})`
        : ''
    const fallbackDescription = `${conditionLabel} ${brandName && !product.title.toLowerCase().includes(brandName.toLowerCase()) ? `${brandName} ` : ''}${product.title}${unitCodeSuffix} from Alang, India. Request unit photos, revision, test status and price today.`

    const description = product.metaDescription?.trim() || fallbackDescription

    const keywords = normalizeKeywordsInput([
      product.primaryKeyword || '',
      ...(Array.isArray(product.keywords) ? product.keywords : []),
      ...(Array.isArray(product.alternatePartNumbers) ? product.alternatePartNumbers : []),
      product.title || '',
      brandName && product.modelNumber ? `${brandName} ${product.modelNumber}` : '',
      brandName && product.sku ? `${brandName} ${product.sku}` : '',
      brandName ? `${brandName} marine spare parts` : '',
      categoryName ? `${categoryName} spare parts` : '',
      `${product.title} ${conditionLabel.toLowerCase()}`,
      'Alang marine spare parts',
      'Corona Marine Parts',
    ])

    const seoImageUrls = getProductSeoImageUrls(product, SITE_URL)
    const ogImage = seoImageUrls[0] || `${SITE_URL}/hero-desktop.png`

    return {
      title,
      description,
      keywords,
      alternates: {
        canonical: `${SITE_URL}/product/${canonicalSlug}`,
      },
      openGraph: {
        title: baseTitle.toLowerCase().includes('corona marine') ? baseTitle : `${baseTitle} | Corona Marine Parts`,
        description,
        images: [{
          url: ogImage,
          width: 1200,
          height: 630,
          alt: getProductAngleAlt(product, 0),
        }],
        url: `${SITE_URL}/product/${canonicalSlug}`,
        type: 'article',
        siteName: 'Corona Marine Parts',
      },
      twitter: {
        card: 'summary_large_image',
        title: baseTitle.toLowerCase().includes('corona marine') ? baseTitle : `${baseTitle} | Corona Marine Parts`,
        description,
        images: [ogImage],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
    }
  } catch (error) {
    const readableTitle = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    return {
      title: `${readableTitle} | Marine Spare Parts`,
      description: `${readableTitle} marine spare parts from Alang, India. Worldwide shipping available.`,
    }
  }
}

export async function generateStaticParams() {
  try {
    const products = await getProducts()
    return products
      .map((product: any) => getProductSlug(product))
      .filter((s: string) => Boolean(s) && !isObjectIdString(s))
      .map((slug: string) => ({ slug }))
  } catch (error) {
    return []
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const product = await getProductBySlugOrId(decodedSlug);
  const canonicalSlug = product ? getProductSlug(product) : decodedSlug;

  if (
    product &&
    canonicalSlug &&
    canonicalSlug !== decodedSlug &&
    (isObjectIdString(decodedSlug) || decodedSlug === product._id?.toString() || decodedSlug.toLowerCase().includes('alaram'))
  ) {
    permanentRedirect(`/product/${canonicalSlug}`);
  }

  const relatedProducts = product ? await getRelatedProducts(product, 4) : [];

  return (
    <>
      {product && <ProductStructuredData product={product} slug={canonicalSlug} />}
      <ProductDetailContent
        slug={canonicalSlug}
        initialProduct={product}
        initialRelatedProducts={relatedProducts}
      />
    </>
  );
}
