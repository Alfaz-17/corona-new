import { Metadata } from 'next'
import ServicesContent from './services-content'
import { SITE_URL } from '@/lib/site-config'

export const metadata: Metadata = {
  title: {
    absolute: 'Marine Services & Engineering Support | Corona Marine',
  },
  description:
    'Marine automation sourcing, part-number matching, condition inspection, and worldwide export logistics from Alang, Gujarat, India.',
  keywords: [
    'marine spare parts sourcing service',
    'obsolete marine automation search',
    'ship spares testing and inspection',
    'marine export logistics Alang India',
    'part number matching marine spares',
  ],
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Marine Services & Engineering Support | Corona Marine Parts',
    description:
      'Marine automation sourcing, part-number matching, inspection, and worldwide logistics from Alang, India.',
    url: `${SITE_URL}/services`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marine Services & Engineering Support | Corona Marine Parts',
    description:
      'Marine automation sourcing, part-number matching, inspection, and worldwide logistics from Alang, India.',
  },
}

export default function ServicesPage() {
  return <ServicesContent />
}
