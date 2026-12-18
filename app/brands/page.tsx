import { Metadata } from 'next'
import BrandsContent from './brands-content'
import { getBrands } from '@/lib/catalog-data'
import { SITE_URL } from '@/lib/site-config'

export const revalidate = 3600

export const metadata: Metadata = {
  title: {
    absolute: 'Marine Spare Parts by Brand | Kongsberg, Siemens, ABB',
  },
  description:
    'Find marine spares by brand: Kongsberg, Siemens, ABB, Woodward, Alfa Laval and more. Send your part number for availability.',
  keywords: [
    'marine spare parts by brand',
    'Kongsberg marine automation spares',
    'ABB marine automation parts',
    'Siemens ship PLC spares',
    'Woodward marine governor spares',
    'Alfa Laval purifier spares',
    'Furuno JRC marine radar parts',
  ],
  alternates: {
    canonical: '/brands',
  },
  openGraph: {
    title: 'Marine Spare Parts by Brand | Corona Marine Parts',
    description:
      'Find marine automation and ship spares by manufacturer: Kongsberg, Siemens, ABB, Woodward, Alfa Laval, Furuno and more.',
    url: `${SITE_URL}/brands`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marine Spare Parts by Brand | Corona Marine Parts',
    description:
      'Find marine automation and ship spares by manufacturer: Kongsberg, Siemens, ABB, Woodward, Alfa Laval, Furuno and more.',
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
}

export default async function BrandsPage() {
  const brands = await getBrands();
  return <BrandsContent initialBrands={brands} />
}
