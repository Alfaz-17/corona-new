import { Metadata } from 'next'
import { Suspense } from 'react'
import ProductsContent from './products-content'
import { MarineLoader } from '@/components/common/marine-loader'
import ItemListStructuredData from '@/components/seo/item-list-structured-data'
import { getCategories, getProducts } from '@/lib/catalog-data'
import { SITE_URL } from '@/lib/site-config'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Marine Spare Parts Inventory',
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
    canonical: '/products',
  },
  openGraph: {
    title: 'Marine Spare Parts Inventory | Corona Marine Parts',
    description:
      'Browse marine automation, engine alarm, PLC, navigation and safety spares sourced from Alang, India.',
    url: `${SITE_URL}/products`,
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
    title: 'Marine Spare Parts Inventory | Corona Marine Parts',
    description:
      'Browse marine automation, engine alarm, PLC, navigation and safety spares exported from Alang, India.',
    images: [`${SITE_URL}/products-hero.png`],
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

export default async function ProductsPage() {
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
        <ProductsContent initialProducts={products} initialCategories={categories} />
      </Suspense>
    </>
  )
}
