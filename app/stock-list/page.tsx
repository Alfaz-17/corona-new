import { Metadata } from 'next';
import StockListContent from './stock-list-content';
import ItemListStructuredData from '@/components/seo/item-list-structured-data';
import { getCategories, getProducts } from '@/lib/catalog-data';
import { SITE_URL } from '@/lib/site-config';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: {
    absolute: 'Marine Spare Parts Stock List | Part Numbers & Models | Corona Marine Parts',
  },
  description:
    'Searchable live inventory of marine automation modules, PLCs, I/O cards, alarm panels, radar spares, and instrumentation stocked by Corona Marine Parts in Alang, India.',
  keywords: [
    'marine spare parts stock list',
    'marine automation part numbers list',
    'ship spares stock India',
    'Alang marine electronics stock list',
    'Kongsberg Siemens ABB marine spares list',
    'Corona Marine Parts stock',
  ],
  alternates: {
    canonical: '/stock-list',
  },
  openGraph: {
    title: 'Marine Spare Parts Stock List | Corona Marine Parts',
    description:
      'Live searchable table of marine automation spares, part numbers, conditions, and models ready for dispatch from Alang, India.',
    url: `${SITE_URL}/stock-list`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marine Spare Parts Stock List | Corona Marine Parts',
    description:
      'Search verified marine spare parts by brand, model, or manufacturer part number.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
};

export default async function StockListPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <>
      <ItemListStructuredData
        products={products}
        listName="Corona Marine Parts Live Stock List"
        listUrl={`${SITE_URL}/stock-list`}
      />
      <StockListContent initialProducts={products} categories={categories} />
    </>
  );
}
