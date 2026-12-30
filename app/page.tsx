import { Hero } from "@/components/boty/hero"
import { CoreCategories } from "@/components/boty/core-categories"
import { WhatWeDo } from "@/components/boty/what-we-do"
import { ProductGrid } from "@/components/boty/product-grid"
import { StatsSection } from "@/components/boty/stats-section"
import { WhyChoose } from "@/components/boty/why-choose"
import { FaqSection } from "@/components/boty/faq-section"
import FaqStructuredData from "@/components/seo/faq-schema"
import dynamic from "next/dynamic"
import { Metadata } from "next"
import { getBrands, getCategories, getFeaturedProductsOrLatest } from "@/lib/catalog-data"
import { HOMEPAGE_FAQS } from "@/lib/seo-faqs"
import { SITE_URL } from "@/lib/site-config"

export const revalidate = 3600

const BrandGrid = dynamic(() => import("@/components/boty/brands-grid").then((m) => m.BrandGrid), { ssr: true })
const HowToOrder = dynamic(() => import("@/components/boty/how-to-order").then((m) => m.HowToOrder), { ssr: true })
const Newsletter = dynamic(() => import("@/components/boty/newsletter").then((m) => m.Newsletter), { ssr: true })

export const metadata: Metadata = {
  title: {
    absolute: "Marine Automation & Ship Spare Parts | Corona Marine",
  },
  description:
    "New, unused surplus & used marine automation, ship spare parts & vessel spare parts from Alang, India. 24-hour air dispatch worldwide & 30-day return policy.",
  keywords: [
    "ship spare parts",
    "vessel spare parts",
    "marine automation parts supplier India",
    "marine machinery spare parts",
    "marine automation spare parts supplier",
    "Alang ship spare parts stockist exporter",
    "used marine electronics Bhavnagar",
    "used ship automation spares India",
    "marine PLC HMI PCB I/O module supplier",
    "surplus marine automation & ship spares",
    "Kongsberg ABB Siemens Consilium marine spares",
    "Corona Marine Parts",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Marine Automation & Ship Spare Parts | Corona Marine",
    description:
      "New, unused surplus and used marine automation, ship spare parts, and vessel spare parts from Alang, India. 24h global dispatch.",
    url: SITE_URL,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/hero-desktop.png`,
        width: 1920,
        height: 800,
        alt: "Corona Marine Parts - Marine Automation & Ship Spare Parts Supplier in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marine Automation & Ship Spare Parts | Corona Marine",
    description:
      "New, unused surplus and used marine automation, ship spare parts, and vessel spare parts from Alang, India.",
    images: [`${SITE_URL}/hero-desktop.png`],
  },
}

export default async function HomePage() {
  const [initialProducts, initialBrands, initialCategories] = await Promise.all([
    getFeaturedProductsOrLatest(8),
    getBrands(),
    getCategories(),
  ])

  return (
    <main>
      <FaqStructuredData faqs={HOMEPAGE_FAQS} />
      <Hero />
      <CoreCategories initialCategories={initialCategories} />
      <WhatWeDo />
      <ProductGrid initialProducts={initialProducts} />
      <StatsSection />
      <WhyChoose />
      <BrandGrid initialBrands={initialBrands} />
      <HowToOrder />
      <FaqSection
        faqs={HOMEPAGE_FAQS}
        heading="Frequently Asked Questions"
        split
      />
      <Newsletter />
    </main>
  )
}
