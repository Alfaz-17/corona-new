import { Metadata } from 'next'
import AboutContent from './about-content'
import { SITE_URL } from '@/lib/site-config'

export const metadata: Metadata = {
  title: {
    absolute: 'About Corona Marine Parts | Alang Marine Spares Exporter',
  },
  description:
    'Founded 2023, Corona Marine Parts sources, tests and exports marine automation spares from Alang, India to ship owners worldwide.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Corona Marine Parts | Alang Marine Spares Exporter',
    description:
      'Founded 2023, Corona Marine Parts sources, tests and exports marine automation spares from Alang, India to ship owners worldwide.',
    url: `${SITE_URL}/about`,
  },
}

export default function AboutPage() {
  return <AboutContent />
}
