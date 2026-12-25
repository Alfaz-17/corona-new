import { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import ProductDetailContent from './product-detail-content'
import ProductStructuredData from '@/components/seo/product-structured-data'
import { getProductBySlugOrId, getProducts, getRelatedProducts } from '@/lib/catalog-data'
import { getEditorialGuideBySlug, getGuideForProduct } from '@/lib/editorial-guides'
import {
  formatAbsoluteSeoTitle,
  getPrimaryBrandLabel,
  getProductAngleAlt,
  getProductSeoImageUrls,
  SITE_URL,
} from '@/lib/site-config'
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
        title: { absolute: formatAbsoluteSeoTitle(readableTitle, 60) },
        description: `${readableTitle} marine spare parts from Alang, India with worldwide shipping. Contact Corona Marine Parts to request availability and a quote.`,
        keywords: [readableTitle, 'marine spare parts', 'ship automation spares', 'Alang India', 'Corona Marine Parts'],
        alternates: {
          canonical: `${SITE_URL}/product/${slug}`,
        },
        robots: {
          index: false,
          follow: true,
        },
      }
    }

    const canonicalSlug = getProductSlug(product)
    const brandName = getPrimaryBrandLabel(product)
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

    const formattedTitle = formatAbsoluteSeoTitle(baseTitle, 60)
    const title = { absolute: formattedTitle }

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
        title: formattedTitle,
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
        title: formattedTitle,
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
      title: { absolute: formatAbsoluteSeoTitle(readableTitle, 60) },
      description: `${readableTitle} marine spare parts from Alang, India. Worldwide shipping available.`,
      alternates: {
        canonical: `${SITE_URL}/product/${slug}`,
      },
      robots: {
        index: false,
        follow: true,
      },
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

  if (!product) {
    if (isObjectIdString(decodedSlug)) {
      permanentRedirect('/products');
    }
    notFound();
  }

  const canonicalSlug = getProductSlug(product);

  if (
    canonicalSlug &&
    canonicalSlug !== decodedSlug &&
    (isObjectIdString(decodedSlug) || decodedSlug === product._id?.toString() || decodedSlug.toLowerCase().includes('alaram'))
  ) {
    permanentRedirect(`/product/${canonicalSlug}`);
  }

  const relatedProducts = product ? await getRelatedProducts(product, 4) : [];
  const primaryGuide = getGuideForProduct(product);
  const nameplateGuide = getEditorialGuideBySlug('how-to-identify-marine-automation-part-nameplate');
  const relatedGuides: Array<{ slug: string; title: string; shortLabel?: string }> = [
    { slug: primaryGuide.slug, title: primaryGuide.title, shortLabel: primaryGuide.shortLabel },
  ];
  if (/rosemount|3051/i.test(`${canonicalSlug} ${product.title || ''} ${product.brandName || ''}`)) {
    relatedGuides.push({
      slug: 'rosemount-3051cd2a-model-code-guide',
      title: 'How to Read a Rosemount 3051CD2A Model Code Before Ordering',
      shortLabel: '3051CD2A Model Code Guide',
    });
  }
  if (nameplateGuide && nameplateGuide.slug !== primaryGuide.slug) {
    relatedGuides.push({
      slug: nameplateGuide.slug,
      title: nameplateGuide.title,
      shortLabel: nameplateGuide.shortLabel,
    });
  }

  return (
    <>
      {product && <ProductStructuredData product={product} slug={canonicalSlug} />}
      <ProductDetailContent
        slug={canonicalSlug}
        initialProduct={product}
        initialRelatedProducts={relatedProducts}
        initialRelatedGuides={relatedGuides}
      />
    </>
  );
}
