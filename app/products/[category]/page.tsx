import { Metadata } from 'next'
import { Suspense } from 'react'
import CategoryContent from './category-content'
import { MarineLoader } from '@/components/common/marine-loader'
import ItemListStructuredData from '@/components/seo/item-list-structured-data'
import FaqStructuredData from '@/components/seo/faq-schema'
import { getCategories, getCategoryBySlugOrId, getProducts } from '@/lib/catalog-data'
import { CORE_CATEGORY_SLUGS, getCategorySeoProfile, isKnownCategorySeoSlug } from '@/lib/category-seo'
import { getCategoryFaqs } from '@/lib/seo-faqs'
import { SITE_URL } from '@/lib/site-config'

export const revalidate = 3600

type Props = {
  params: Promise<{ category: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const decodedCategory = decodeURIComponent(category)

  try {
    const categoryObj = await getCategoryBySlugOrId(decodedCategory)
    const seoProfile = getCategorySeoProfile(
      (categoryObj as any)?.slug || decodedCategory,
      (categoryObj as any)?.name
    )
    const categoryName = (categoryObj as any)?.name || seoProfile.name
    const isKnown = isKnownCategorySeoSlug(decodedCategory)

    const title = seoProfile.title
    const description = seoProfile.metaDescription
    const canonicalSlug =
      (categoryObj as any)?.slug || (isKnown ? seoProfile.slug : decodedCategory)

    const products = categoryObj
      ? await getProducts({ categoryId: (categoryObj as any)._id })
      : []
    const shouldIndex = products.length > 0 || Boolean(categoryObj) || isKnown

    return {
      title,
      description,
      alternates: {
        canonical: `/products/${canonicalSlug}`,
      },
      openGraph: {
        title: `${title} | Corona Marine Parts`,
        description,
        url: `${SITE_URL}/products/${canonicalSlug}`,
        type: 'website',
        images: [{
          url: (categoryObj as any)?.image || `${SITE_URL}/products-hero.png`,
          width: 1200,
          height: 630,
          alt: `${categoryName} - Marine Spare Parts from Alang, India`,
        }],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${title} | Corona Marine Parts`,
        description,
      },
      robots: {
        index: shouldIndex,
        follow: true,
        googleBot: {
          index: shouldIndex,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
    }
  } catch {
    const fallbackProfile = getCategorySeoProfile(decodedCategory)
    return {
      title: fallbackProfile.title,
      description: fallbackProfile.metaDescription,
      robots: {
        index: isKnownCategorySeoSlug(decodedCategory),
        follow: true,
      },
    }
  }
}

export async function generateStaticParams() {
  try {
    const categories = await getCategories()
    const slugSet = new Set<string>([
      ...categories.map((c: any) => c.slug || c._id).filter(Boolean),
      ...CORE_CATEGORY_SLUGS,
      'navigation',
      'pumps',
      'hydraulic',
    ])
    return Array.from(slugSet).map((slug) => ({ category: slug }))
  } catch {
    return CORE_CATEGORY_SLUGS.map((slug) => ({ category: slug }))
  }
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params
  const decodedCategory = decodeURIComponent(category)
  const [categoryObj, allCategories] = await Promise.all([
    getCategoryBySlugOrId(decodedCategory),
    getCategories(),
  ])
  const products = categoryObj
    ? await getProducts({ categoryId: (categoryObj as any)._id })
    : []

  const seoProfile = getCategorySeoProfile(
    (categoryObj as any)?.slug || decodedCategory,
    (categoryObj as any)?.name
  )
  const categoryName = (categoryObj as any)?.name || seoProfile.name
  const canonicalSlug =
    (categoryObj as any)?.slug ||
    (isKnownCategorySeoSlug(decodedCategory) ? seoProfile.slug : decodedCategory)
  const faqs = getCategoryFaqs(categoryName)

  return (
    <>
      <ItemListStructuredData
        products={products}
        listName={`${categoryName} - Corona Marine Parts`}
        listUrl={`${SITE_URL}/products/${canonicalSlug}`}
      />
      <FaqStructuredData faqs={faqs} />
      <Suspense fallback={<MarineLoader />}>
        <CategoryContent
          initialProducts={products}
          initialCategory={categoryObj}
          initialAllCategories={allCategories}
          faqs={faqs}
          seoProfile={seoProfile}
        />
      </Suspense>
    </>
  )
}
