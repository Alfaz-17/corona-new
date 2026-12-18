import { Metadata } from 'next'
import { permanentRedirect } from 'next/navigation'
import BrandDetailContent from './brand-detail-content'
import ItemListStructuredData from '@/components/seo/item-list-structured-data'
import { getBrandInfoAndProducts, getBrands } from '@/lib/catalog-data'
import { SITE_URL } from '@/lib/site-config'
import { brandToSlug, formatBrandDisplayName } from '@/lib/utils'

export const revalidate = 3600

type Props = {
  params: Promise<{ brandName: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brandName } = await params
  const { brandInfo, products } = await getBrandInfoAndProducts(brandName)
  const displayName = formatBrandDisplayName(brandInfo?.name || brandName)
  const cleanSlug = brandToSlug(brandInfo?.name || brandName)
  const shouldIndex = products.length >= 3 || Boolean(brandInfo?.description?.trim())

  return {
    title: `${displayName} Marine Spare Parts`,
    description:
      brandInfo?.description?.trim() ||
      `Supply of ${displayName} marine automation, electronics, and ship spare parts from Bhavnagar, near Alang, India. Condition stated and shipped worldwide.`,
    alternates: {
      canonical: `/brand/${cleanSlug}`,
    },
    openGraph: {
      title: `${displayName} Marine Spare Parts | Corona Marine Parts`,
      description: `Browse ${displayName} marine equipment and spare parts sourced from Bhavnagar, near Alang, India with worldwide delivery.`,
      url: `${SITE_URL}/brand/${cleanSlug}`,
      type: 'website',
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
    const seen = new Set<string>()
    return brands
      .map((b: any) => brandToSlug(b.name || ''))
      .filter((slug: string) => {
        if (!slug || seen.has(slug)) return false
        seen.add(slug)
        return true
      })
      .map((slug: string) => ({ brandName: slug }))
  } catch {
    return []
  }
}

export default async function BrandPage({ params }: Props) {
  const { brandName } = await params
  const cleanSlug = brandToSlug(decodeURIComponent(brandName))
  if (cleanSlug && decodeURIComponent(brandName) !== cleanSlug) {
    permanentRedirect(`/brand/${cleanSlug}`)
  }

  const { brandInfo, products } = await getBrandInfoAndProducts(brandName)
  const displayName = formatBrandDisplayName(brandInfo?.name || brandName)

  return (
    <>
      <ItemListStructuredData
        products={products}
        listName={`${displayName} Marine Spare Parts`}
        listUrl={`${SITE_URL}/brand/${cleanSlug}`}
      />
      <BrandDetailContent
        initialProducts={products}
        initialBrandInfo={brandInfo}
        displayNameOverride={displayName}
      />
    </>
  )
}
