import { Metadata } from 'next'
import AboutContent from './about-content'
import { SITE_URL } from '@/lib/site-config'

export const metadata: Metadata = {
  title: {
    absolute: 'About Corona Marine Parts | Alang Marine Spares Exporter',
  },
  description:
    'Founded 2023, Corona Marine Parts sources, tests and exports marine automation spares from Alang, India to ship owners worldwide.',
  keywords: [
    'About Corona Marine Parts',
    'Alang marine spares exporter',
    'Bhavnagar ship spare parts supplier',
    'marine automation inspection Gujarat',
    'used marine equipment Alang India',
  ],
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Corona Marine Parts | Alang Marine Spares Exporter',
    description:
      'Founded 2023, Corona Marine Parts sources, tests and exports marine automation spares from Alang, India to ship owners worldwide.',
    url: `${SITE_URL}/about`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Corona Marine Parts | Alang Marine Spares Exporter',
    description:
      'Founded 2023, Corona Marine Parts sources, tests and exports marine automation spares from Alang, India to ship owners worldwide.',
  },
}

export default function AboutPage() {
  return <AboutContent />
}
