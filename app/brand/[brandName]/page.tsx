import { Metadata } from 'next'
import { permanentRedirect } from 'next/navigation'
import BrandDetailContent from './brand-detail-content'
import ItemListStructuredData from '@/components/seo/item-list-structured-data'
import FaqStructuredData from '@/components/seo/faq-schema'
import { getBrandInfoAndProducts, getBrands } from '@/lib/catalog-data'
import { ALL_CURATED_BRAND_SLUGS, getBrandSeoProfile, isKnownCuratedBrandSlug } from '@/lib/brand-seo'
import { SITE_URL } from '@/lib/site-config'
import { brandToSlug, formatBrandDisplayName, normalizeKeywordsInput } from '@/lib/utils'

export const revalidate = 3600

type Props = {
  params: Promise<{ brandName: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brandName } = await params
  const { brandInfo, products } = await getBrandInfoAndProducts(brandName)
  const cleanSlug = brandToSlug(brandInfo?.name || brandName)
  const brandProfile = getBrandSeoProfile(cleanSlug, brandInfo?.name)
  const displayName = brandProfile.name || formatBrandDisplayName(brandInfo?.name || brandName)
  const shouldIndex =
    products.length >= 3 ||
    Boolean(brandInfo?.description?.trim()) ||
    isKnownCuratedBrandSlug(cleanSlug)

  const rawTitle = (brandInfo as any)?.metaTitle?.trim() || brandProfile.metaTitle
  const title = rawTitle.toLowerCase().includes('corona marine')
    ? { absolute: rawTitle }
    : rawTitle
  const ogTitle = rawTitle.toLowerCase().includes('corona marine')
    ? rawTitle
    : `${rawTitle} | Corona Marine Parts`
  const description =
    (brandInfo as any)?.metaDescription?.trim() ||
    brandInfo?.description?.trim() ||
    brandProfile.metaDescription
  const keywords = normalizeKeywordsInput([
    (brandInfo as any)?.primaryKeyword || '',
    ...(Array.isArray((brandInfo as any)?.keywords) ? (brandInfo as any).keywords : []),
    ...brandProfile.keywords,
    `${displayName} marine supplier India`,
    `${displayName} spares Alang`,
    'Corona Marine Parts',
  ])

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: `/brand/${cleanSlug}`,
    },
    openGraph: {
      title: ogTitle,
      description,
      url: `${SITE_URL}/brand/${cleanSlug}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
    },
    robots: {
      index: shouldIndex,
      follow: true,
      googleBot: {
        index: shouldIndex,
        follow: true,
        'max-image-preview': 'large',
      },
    },
  }
}

export async function generateStaticParams() {
  try {
    const brands = await getBrands()
    const seen = new Set<string>(ALL_CURATED_BRAND_SLUGS)
    for (const b of brands as any[]) {
      const slug = brandToSlug(b.name || '')
      if (slug) seen.add(slug)
    }
    return Array.from(seen).map((slug) => ({ brandName: slug }))
  } catch {
    return ALL_CURATED_BRAND_SLUGS.map((slug) => ({ brandName: slug }))
  }
}

export default async function BrandPage({ params }: Props) {
  const { brandName } = await params
  const cleanSlug = brandToSlug(decodeURIComponent(brandName))
  if (cleanSlug && decodeURIComponent(brandName) !== cleanSlug) {
    permanentRedirect(`/brand/${cleanSlug}`)
  }

  const { brandInfo, products } = await getBrandInfoAndProducts(brandName)
  const brandProfile = getBrandSeoProfile(cleanSlug, brandInfo?.name)
  const displayName = brandProfile.name || formatBrandDisplayName(brandInfo?.name || brandName)

  return (
    <>
      <ItemListStructuredData
        products={products}
        listName={`${displayName} Marine Spare Parts`}
        listUrl={`${SITE_URL}/brand/${cleanSlug}`}
      />
      <FaqStructuredData faqs={brandProfile.faqs} />
      <BrandDetailContent
        initialProducts={products}
        initialBrandInfo={brandInfo}
        displayNameOverride={displayName}
        brandProfile={brandProfile}
      />
    </>
  )
}
