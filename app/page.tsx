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
    absolute: 'Marine Automation Spare Parts Supplier, Alang | Corona Marine',
  },
  description:
    'Reconditioned and new marine automation, electronics and ship spare parts from Alang, India. Tested, warranty-backed, worldwide shipping. Request a quote.',
  keywords: [
    'marine automation spare parts supplier India',
    'Alang ship spare parts exporter',
    'used marine electronics Bhavnagar',
    'reconditioned marine automation parts',
    'marine PLC I/O module supplier',
    'Kongsberg ABB Siemens marine spares',
    'Corona Marine Parts',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Marine Automation Spare Parts Supplier, Alang | Corona Marine',
    description:
      'Reconditioned and new marine automation, electronics and ship spare parts from Alang, India. Tested, warranty-backed, worldwide shipping.',
    url: SITE_URL,
    type: 'website',
    images: [{
      url: `${SITE_URL}/hero-desktop.png`,
      width: 1920,
      height: 800,
      alt: 'Corona Marine Parts - Marine Automation & Ship Spare Parts Supplier from Alang, India',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marine Automation Spare Parts Supplier, Alang | Corona Marine',
    description:
      'Reconditioned and new marine automation, electronics and ship spare parts from Alang, India. Worldwide shipping available.',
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
