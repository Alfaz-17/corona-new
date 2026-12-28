import { Metadata } from 'next'
import ContactFormSection from './contact-form-section'
import { SITE_URL } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Request a Marine Spare Parts Quote',
  description:
    'Send your part number or equipment details via our inquiry form or email sales@coronamarineparts.com.',
  keywords: [
    'request marine spare parts quote',
    'Corona Marine Parts contact',
    'Alang ship spares supplier',
    'marine part number inquiry India',
    'Bhavnagar marine automation supplier',
  ],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Request a Marine Spare Parts Quote | Corona Marine Parts',
    description:
      'Send your part number or equipment details via our inquiry form or email sales@coronamarineparts.com.',
    url: `${SITE_URL}/contact`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Request a Marine Spare Parts Quote | Corona Marine Parts',
    description:
      'Send your part number or equipment details via our inquiry form or email sales@coronamarineparts.com.',
  },
}

export default function ContactPage() {
  return <ContactFormSection />
}
