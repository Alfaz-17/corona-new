import { Metadata } from 'next'
import { Suspense } from 'react'
import { notFound, permanentRedirect } from 'next/navigation'
import CategoryContent from './category-content'
import { MarineLoader } from '@/components/common/marine-loader'
import ItemListStructuredData from '@/components/seo/item-list-structured-data'
import FaqStructuredData from '@/components/seo/faq-schema'
import { getCategories, getCategoryBySlugOrId, getProductsForCategory } from '@/lib/catalog-data'
import { ALL_SEO_CATEGORY_SLUGS, getCategorySeoProfile, isKnownCategorySeoSlug } from '@/lib/category-seo'
import { getCategoryFaqs } from '@/lib/seo-faqs'
import { formatAbsoluteSeoTitle, SITE_URL } from '@/lib/site-config'
import { getCategorySlug, isObjectIdString, normalizeKeywordsInput } from '@/lib/utils'

export const revalidate = 3600

type Props = {
  params: Promise<{ category: string }>
  searchParams?: Promise<{ page?: string }>
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { category } = await params
  const resolvedSearchParams = searchParams ? await searchParams : {}
  const pageNum = Math.max(1, Number(resolvedSearchParams?.page) || 1)
  const decodedCategory = decodeURIComponent(category)

  try {
    const categoryObj = await getCategoryBySlugOrId(decodedCategory)
    const dbSlug = categoryObj ? getCategorySlug(categoryObj as any) : ''
    const seoProfile = getCategorySeoProfile(
      dbSlug || decodedCategory,
      (categoryObj as any)?.name
    )
    const categoryName = (categoryObj as any)?.name || seoProfile.name
    const isKnown = isKnownCategorySeoSlug(decodedCategory)

    const baseTitle = (categoryObj as any)?.metaTitle?.trim() || seoProfile.title
    const rawTitle = pageNum > 1 ? `${baseTitle.replace(/\s*\|\s*Corona Marine.*$/i, '')} - Page ${pageNum} | Corona Marine` : baseTitle
    const formattedTitle = formatAbsoluteSeoTitle(rawTitle, 60)
    const title = { absolute: formattedTitle }
    const ogTitle = formattedTitle
    const description = (categoryObj as any)?.metaDescription?.trim() || seoProfile.metaDescription
    const keywords = normalizeKeywordsInput([
      (categoryObj as any)?.primaryKeyword || '',
      ...(Array.isArray((categoryObj as any)?.keywords) ? (categoryObj as any).keywords : []),
      ...seoProfile.keywords,
      `${categoryName} Alang`,
      'Corona Marine Parts',
    ])
    const canonicalSlug =
      dbSlug || (isKnown ? seoProfile.slug : decodedCategory)
    const canonicalUrl = pageNum > 1 ? `/products/${canonicalSlug}?page=${pageNum}` : `/products/${canonicalSlug}`

    const products = await getProductsForCategory(categoryObj, seoProfile)
    const shouldIndex = products.length > 0 || Boolean(categoryObj) || isKnown

    return {
      title,
      description,
      keywords,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: ogTitle,
        description,
        url: `${SITE_URL}${canonicalUrl}`,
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
          'max-snippet': -1,
        },
      },
    }
  } catch {
    const fallbackProfile = getCategorySeoProfile(decodedCategory)
    const formattedFallbackTitle = formatAbsoluteSeoTitle(fallbackProfile.title, 60)
    return {
      title: { absolute: formattedFallbackTitle },
      description: fallbackProfile.metaDescription,
      keywords: fallbackProfile.keywords,
      alternates: {
        canonical: `/products/${decodedCategory}`,
      },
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
      ...categories.map((c: any) => getCategorySlug(c)).filter((s: string) => Boolean(s) && !isObjectIdString(s)),
      ...ALL_SEO_CATEGORY_SLUGS,
    ])
    return Array.from(slugSet).map((slug) => ({ category: slug }))
  } catch {
    return ALL_SEO_CATEGORY_SLUGS.map((slug) => ({ category: slug }))
  }
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { category } = await params
  const resolvedSearchParams = searchParams ? await searchParams : {}
  const pageNum = Math.max(1, Number(resolvedSearchParams?.page) || 1)
  const decodedCategory = decodeURIComponent(category)
  const [categoryObj, allCategories] = await Promise.all([
    getCategoryBySlugOrId(decodedCategory),
    getCategories(),
  ])
  const isKnown = isKnownCategorySeoSlug(decodedCategory)

  if (!categoryObj && !isKnown) {
    if (isObjectIdString(decodedCategory)) {
      permanentRedirect('/products')
    }
    notFound()
  }

  const dbSlug = categoryObj ? getCategorySlug(categoryObj as any) : ''
  const seoProfile = getCategorySeoProfile(
    dbSlug || decodedCategory,
    (categoryObj as any)?.name
  )
  const canonicalSlug =
    dbSlug ||
    (isKnown ? seoProfile.slug : decodedCategory)

  if (
    canonicalSlug &&
    canonicalSlug !== decodedCategory &&
    (isObjectIdString(decodedCategory) || decodedCategory.toLowerCase().includes('alaram'))
  ) {
    permanentRedirect(`/products/${canonicalSlug}`)
  }

  const products = await getProductsForCategory(categoryObj, seoProfile)
  const categoryName = seoProfile.name || (categoryObj as any)?.name
  const faqs = getCategoryFaqs(categoryName)
  const isBwts = canonicalSlug === 'ballast-water-treatment-systems'
  const pageUrl = `${SITE_URL}/products/${canonicalSlug}`

  return (
    <>
      {isBwts && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': `${pageUrl}#page`,
          url: pageUrl,
          name: seoProfile.h1,
          ...(products.length ? { mainEntity: { '@id': `${pageUrl}#items` } } : {}),
        }) }} />
      )}
      <ItemListStructuredData
        products={products}
        listName={`${categoryName} - Corona Marine Parts`}
        listUrl={pageUrl}
        listId={isBwts ? `${pageUrl}#items` : undefined}
      />
      <FaqStructuredData faqs={faqs} />
      <Suspense fallback={<MarineLoader />}>
        <CategoryContent
          initialProducts={products}
          initialCategory={categoryObj}
          initialAllCategories={allCategories}
          faqs={faqs}
          seoProfile={seoProfile}
          initialPage={pageNum}
        />
      </Suspense>
    </>
  )
}
