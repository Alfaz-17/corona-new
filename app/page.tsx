import { Hero } from "@/components/boty/hero"
import { SEOIntro } from "@/components/boty/seo-intro"
import { ProductGrid } from "@/components/boty/product-grid"
import { FaqSection } from "@/components/boty/faq-section"
import FaqStructuredData from "@/components/seo/faq-schema"
import dynamic from 'next/dynamic'
import { Metadata } from 'next'
import { getBrands, getFeaturedProductsOrLatest } from '@/lib/catalog-data'
import { HOMEPAGE_FAQS } from '@/lib/seo-faqs'
import { SITE_URL } from '@/lib/site-config'

export const revalidate = 3600

const BrandGrid = dynamic(() => import("@/components/boty/brands-grid").then(m => m.BrandGrid), { ssr: true })
const FeatureSection = dynamic(() => import("@/components/boty/feature-section").then(m => m.FeatureSection), { ssr: true })
const HowToOrder = dynamic(() => import("@/components/boty/how-to-order").then(m => m.HowToOrder), { ssr: true })
const CTABanner = dynamic(() => import("@/components/boty/cta-banner").then(m => m.CTABanner), { ssr: true })
const Newsletter = dynamic(() => import("@/components/boty/newsletter").then(m => m.Newsletter), { ssr: true })

export const metadata: Metadata = {
  title: {
    absolute: 'Marine Automation Parts Supplier in India | Corona Marine',
  },
  description:
    'New, reconditioned & used marine automation spares from Alang, India. 24-hour dispatch, every-port shipping & 30-day return policy.',
  keywords: [
    'marine automation parts supplier India',
    'marine automation spare parts supplier',
    'Alang ship spare parts stockist exporter',
    'used marine electronics Bhavnagar',
    'reconditioned ship automation spares India',
    'marine PLC HMI PCB I/O module supplier',
    'surplus marine automation & ship spares',
    'Kongsberg ABB Siemens Consilium marine spares',
    'Corona Marine Parts',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Marine Automation Parts Supplier in India | Corona Marine',
    description:
      'New, reconditioned and used marine automation parts from Alang, India. Send your part number for stock, condition and price.',
    url: SITE_URL,
    type: 'website',
    images: [{
      url: `${SITE_URL}/hero-desktop.png`,
      width: 1920,
      height: 800,
      alt: 'Corona Marine Parts - Marine Automation Parts Supplier from Alang, India',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marine Automation Parts Supplier in India | Corona Marine',
    description:
      'New, reconditioned and used marine automation parts from Alang, India. Send your part number for stock, condition and price.',
    images: [`${SITE_URL}/hero-desktop.png`],
  },
}

export default async function HomePage() {
  const [initialProducts, initialBrands] = await Promise.all([
    getFeaturedProductsOrLatest(8),
    getBrands(),
  ]);

  return (
    <main>
      <FaqStructuredData faqs={HOMEPAGE_FAQS} />
      <Hero />
      <SEOIntro />
      <ProductGrid initialProducts={initialProducts} />
      <BrandGrid initialBrands={initialBrands} />
      <FeatureSection />
      <HowToOrder />
      <CTABanner />
      <FaqSection
        faqs={HOMEPAGE_FAQS}
        eyebrow="Buyers Guide & FAQs"
        heading="Frequently Asked Questions"
      />
      <Newsletter />
    </main>
  )
}
