import { Metadata } from 'next'
import { Suspense } from 'react'
import ProductsContent from './products-content'
import { MarineLoader } from '@/components/common/marine-loader'
import ItemListStructuredData from '@/components/seo/item-list-structured-data'
import { getCategories, getProducts } from '@/lib/catalog-data'
import { formatAbsoluteSeoTitle, SITE_URL } from '@/lib/site-config'

export const revalidate = 3600

type ProductsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateMetadata({ searchParams }: ProductsPageProps): Promise<Metadata> {
  const resolvedParams = await searchParams
  const pageNum = Math.max(1, Number(resolvedParams?.page) || 1)
  const hasFilterQuery = Object.entries(resolvedParams || {}).some(([key, val]) => {
    if (key === 'page') return false
    if (Array.isArray(val)) return val.some((item) => item.trim().length > 0)
    return typeof val === 'string' && val.trim().length > 0
  })

  const rawTitle = pageNum > 1
    ? `Marine Spare Parts Inventory - Page ${pageNum} | Corona Marine`
    : 'Marine Spare Parts Inventory | Corona Marine Parts'
  const formattedTitle = formatAbsoluteSeoTitle(rawTitle, 60)
  const canonicalUrl = pageNum > 1 && !hasFilterQuery ? `/products?page=${pageNum}` : '/products'

  return {
    title: { absolute: formattedTitle },
    description:
      'Browse marine automation, engine alarm, PLC, navigation and safety spares. Part-number search, tested condition, export from Alang, India.',
    keywords: [
      'marine spare parts inventory',
      'buy ship automation spare parts',
      'part number marine spares search',
      'marine engine alarm modules',
      'Alang ship spares stock',
      'reconditioned marine PLC parts',
      'Corona Marine Parts catalog',
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: formattedTitle,
      description:
        'Browse marine automation, engine alarm, PLC, navigation and safety spares sourced from Alang, India.',
      url: `${SITE_URL}${canonicalUrl}`,
      type: 'website',
      images: [{
        url: `${SITE_URL}/products-hero.png`,
        width: 1200,
        height: 630,
        alt: 'Marine Spare Parts Inventory - Corona Marine Parts',
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title: formattedTitle,
      description:
        'Browse marine automation, engine alarm, PLC, navigation and safety spares exported from Alang, India.',
      images: [`${SITE_URL}/products-hero.png`],
    },
    robots: {
      index: !hasFilterQuery,
      follow: true,
      googleBot: {
        index: !hasFilterQuery,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedParams = await searchParams;
  const pageNum = Math.max(1, Number(resolvedParams?.page) || 1);
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <>
      <ItemListStructuredData
        products={products}
        listName="Marine Spare Parts Inventory"
        listUrl={`${SITE_URL}/products`}
      />
      <Suspense fallback={<MarineLoader />}>
        <ProductsContent
          initialProducts={products}
          initialCategories={categories}
          initialPage={pageNum}
        />
      </Suspense>
    </>
  )
}
