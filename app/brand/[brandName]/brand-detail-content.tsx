"use client"

import React, { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { MessageCircle } from "lucide-react"
import api from "@/lib/api"
import { MarineLoader } from "@/components/common/marine-loader"
import { PageHero } from "@/components/common/page-hero"
import { ProductCard } from "@/components/product-card"
import Breadcrumbs from "@/components/seo/breadcrumbs"
import { FaqSection } from "@/components/boty/faq-section"
import { BrandSeoProfile, getBrandSeoProfile } from "@/lib/brand-seo"
import { getGuidesForBrand } from "@/lib/editorial-guides"
import { brandToSlug, formatBrandDisplayName } from "@/lib/utils"
import { trackConversion } from "@/lib/analytics"

export default function BrandDetailContent({
  initialProducts,
  initialBrandInfo,
  displayNameOverride,
  brandProfile,
}: {
  initialProducts?: any[]
  initialBrandInfo?: any
  displayNameOverride?: string
  brandProfile?: BrandSeoProfile
}) {
  const params = useParams()
  const brandName = params.brandName as string
  const [products, setProducts] = useState<any[]>(initialProducts || [])
  const [brandInfo, setBrandInfo] = useState<any>(initialBrandInfo || null)
  const [loading, setLoading] = useState(initialProducts === undefined)

  const cleanSlug = brandToSlug(brandInfo?.name || brandName)
  const activeProfile = brandProfile || getBrandSeoProfile(cleanSlug, brandInfo?.name)
  const displayName =
    displayNameOverride || activeProfile.name || formatBrandDisplayName(brandInfo?.name || brandName)

  useEffect(() => {
    if (initialProducts !== undefined) return
    const fetchBrandProducts = async () => {
      try {
        setLoading(true)
        const brandsRes = await api.get("/brands")
        const targetBrand = brandsRes.data.find(
          (b: any) =>
            b._id === brandName ||
            brandToSlug(b.name || "") === brandToSlug(decodeURIComponent(brandName))
        )
        if (targetBrand) setBrandInfo(targetBrand)
        const res = await api.get(
          `/products?brand=${encodeURIComponent(targetBrand ? targetBrand._id : brandName)}`
        )
        setProducts(res.data || [])
      } catch (error) {
        console.error("Error fetching brand products:", error)
      } finally {
        setLoading(false)
      }
    }
    if (brandName) fetchBrandProducts()
  }, [brandName, initialProducts])

  if (loading) return <MarineLoader />

  return (
    <main className="min-h-screen bg-background pb-20">
      <PageHero
        eyebrow="Marine OEM Manufacturer"
        title={activeProfile.h1 || `${displayName} Marine Spare Parts`}
        subtitle={
          products.length > 0
            ? `${products.length} ${displayName} ${products.length === 1 ? "item" : "items"} matched from Alang & Bhavnagar stock.`
            : `Source used, unused surplus, and new ${displayName} spares from Bhavnagar, near Alang Shipyard.`
        }
        image="/pexels-pixabay-163726.jpg"
        compact
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-8 md:pt-10 space-y-10">
        <Breadcrumbs
          items={[
            { label: "Brands", href: "/brands" },
            { label: displayName, href: `/brand/${cleanSlug}` },
          ]}
        />

        {/* Intro Card */}
        <section className="bg-white rounded-2xl border border-border p-6 md:p-8 marine-shadow space-y-4">
          <p className="text-sm sm:text-base text-muted-foreground max-w-4xl leading-relaxed">
            {brandInfo?.description && brandInfo.description.trim().length > 80
              ? brandInfo.description
              : activeProfile.intro}
          </p>
          <p className="text-xs text-muted-foreground">
            <strong className="text-primary">Independent Supplier Notice:</strong> Corona Marine Parts is an independent marine spare parts supplier and is not an authorised OEM distributor unless expressly stated otherwise.
          </p>
          {cleanSlug === "kongsberg" && (
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link href="/kongsberg-rcu-controllers" className="px-4 py-2 rounded-lg bg-background border border-border text-xs font-bold text-primary hover:border-primary hover:text-accent transition-colors">
                RCU502 Controllers Hub →
              </Link>
              <Link href="/kongsberg-rio-420-modules" className="px-4 py-2 rounded-lg bg-background border border-border text-xs font-bold text-primary hover:border-primary hover:text-accent transition-colors">
                RIO 420 Modules (RMP420 / RDIOR420 / RTB420) →
              </Link>
              <Link href="/kongsberg-rio200-modules" className="px-4 py-2 rounded-lg bg-background border border-border text-xs font-bold text-primary hover:border-primary hover:text-accent transition-colors">
                RIO200 Modules (RHUB200-5 / RSER200-4) →
              </Link>
              <Link href="/blog/how-to-identify-marine-automation-part-nameplate" className="px-4 py-2 rounded-lg bg-accent/10 border border-accent/30 text-xs font-bold text-primary hover:bg-accent hover:text-white transition-colors">
                Nameplate Identification Guide →
              </Link>
            </div>
          )}
        </section>

        {/* Product Grid or Sourcing Request Box */}
        <section>
          {products.length === 0 ? (
            <div className="p-10 md:p-14 rounded-2xl border border-border bg-white marine-shadow max-w-3xl mx-auto text-center space-y-5">
              <h2 className="text-2xl font-extrabold text-primary">
                Request {displayName} Spare Parts
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our online listing for {displayName} is currently being updated. Send your part number, model, or nameplate photo and our Bhavnagar sourcing team will check current warehouse and yard stock for you.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  href={`/contact?part=${encodeURIComponent(displayName)}`}
                  className="px-7 py-3 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-colors"
                >
                  Request {displayName} Quote
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    trackConversion("whatsapp_click", { location: "brand_empty", brand: displayName })
                    window.open(
                      `https://wa.me/919376502550?text=${encodeURIComponent(`I'm looking for ${displayName} marine spare parts`)}`,
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1da851] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Part Number
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} tone="light" />
              ))}
            </div>
          )}
        </section>

        {/* Product Families & Identification Tips */}
        <section className="grid md:grid-cols-2 gap-6 pt-6">
          <div className="bg-white rounded-xl border border-border p-7 marine-shadow space-y-6">
            <div>
              <h2 className="text-lg font-extrabold text-primary mb-4">
                {displayName} Equipment &amp; Product Families
              </h2>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {activeProfile.productFamilies.map((fam, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-accent font-extrabold">0{idx + 1}.</span>
                    <span>{fam}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeProfile.relatedCategories.length > 0 && (
              <div className="space-y-5 pt-4 border-t border-border">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                    Related Spare Part Categories
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {activeProfile.relatedCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/products/${cat.slug}`}
                        className="px-3.5 py-1.5 rounded-lg bg-background border border-border text-xs font-semibold text-primary hover:border-primary transition-colors"
                      >
                        {cat.name} →
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                    Related Technical &amp; Matching Guides
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {getGuidesForBrand(cleanSlug, products).map((g) => (
                      <Link
                        key={g.slug}
                        href={`/blog/${g.slug}`}
                        className="px-3.5 py-1.5 rounded-lg bg-background border border-border text-xs font-semibold text-primary hover:border-accent hover:text-accent transition-colors"
                      >
                        {g.shortLabel} →
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-primary-dark text-white rounded-xl p-7 shadow-lg flex flex-col justify-between space-y-6">
            <div>
              <h2 className="text-lg font-extrabold mb-4">
                How to Identify Your {displayName} Part
              </h2>
              <ul className="space-y-3 text-sm text-white/80 mb-5">
                {activeProfile.identificationTips.map((tip, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-accent font-bold">&bull;</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-white/65 leading-relaxed">
                Condition grade (New, Unused Surplus, or Used), pre-dispatch inspection findings, and written warranty terms are confirmed on your quote.{" "}
                <Link href="/warranty-and-testing" className="text-accent-soft underline">
                  Testing &amp; Warranty
                </Link>{" "}
                &middot;{" "}
                <Link href="/shipping-and-export" className="text-accent-soft underline">
                  Worldwide Export
                </Link>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/contact?part=${encodeURIComponent(displayName)}`}
                className="px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-dark text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Request Quote
              </Link>
              <a
                href="tel:+919376502550"
                onClick={() =>
                  trackConversion("phone_click", { location: "brand_page", brand: displayName })
                }
                className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Call +91 93765 02550
              </a>
              <button
                type="button"
                onClick={() => {
                  trackConversion("whatsapp_click", { location: "brand_page", brand: displayName })
                  window.open(
                    `https://wa.me/919376502550?text=${encodeURIComponent(`I'm looking for ${displayName} marine spare parts`)}`,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }}
                className="px-5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1da851] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                WhatsApp
              </button>
            </div>
          </div>
        </section>

        <FaqSection
          compact
          faqs={activeProfile.faqs}
          eyebrow={`${displayName} FAQs`}
          heading={`Common Questions About ${displayName} Marine Spares`}
        />
      </div>
    </main>
  )
}
