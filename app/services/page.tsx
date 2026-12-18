import { Metadata } from 'next'
import ServicesContent from './services-content'
import { SITE_URL } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Marine Services & Engineering Support',
  description:
    'Marine automation sourcing, part-number matching, condition inspection, and worldwide export logistics from Alang, Gujarat, India.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Marine Services & Engineering Support | Corona Marine Parts',
    description:
      'Marine automation sourcing, part-number matching, inspection, and worldwide logistics from Alang, India.',
    url: `${SITE_URL}/services`,
  },
}

export default function ServicesPage() {
  return <ServicesContent />
}
