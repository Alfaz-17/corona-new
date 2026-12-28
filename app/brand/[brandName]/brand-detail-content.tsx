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

const KONGSBERG_PARTS_LIST = [
  {
    model: "RCU502",
    partNumber: "330924",
    whatItIs: "Remote controller unit",
    keyDetail: "Process controller for marine automation",
    fallbackHref: "/product/kongsberg-rcu502-330924-remote-controller-unit",
  },
  {
    model: "RMP420",
    partNumber: "306712",
    whatItIs: "Remote multipurpose I/O module",
    keyDetail: "32 channels, 24 VDC",
    fallbackHref: "/product/kongsberg-rmp420-306712-io-module",
  },
  {
    model: "RDIOR420",
    partNumber: "306713",
    whatItIs: "Digital I/O and relay module",
    keyDetail: "16 solid-state I/O and 16 relay channels",
    fallbackHref: "/product/kongsberg-rdior420-306713-digital-io-relay-module",
  },
  {
    model: "RTB420",
    partNumber: "326843",
    whatItIs: "Remote termination board",
    keyDetail: "Field termination for automation systems",
    fallbackHref: "/product/kongsberg-rtb420-326843-termination-board",
  },
  {
    model: "RHUB200-5",
    partNumber: "603442",
    whatItIs: "RBUS hub and repeater",
    keyDetail: "RIO200 family",
    fallbackHref: "/product/kongsberg-rhub200-5-603442-rbus-hub-module",
  },
  {
    model: "RSER200-4",
    partNumber: "603444",
    whatItIs: "Serial line interface",
    keyDetail: "RS232, RS422, RS485, NMEA 0183",
    fallbackHref: "/product/kongsberg-rser200-4-603444-serial-interface-module",
  },
]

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
        eyebrow={activeProfile.eyebrow || "Independent Marine Spares Supplier"}
        title={activeProfile.h1 || `${displayName} Marine Spare Parts`}
        subtitle={
          products.length > 0
            ? `${products.length} ${displayName} ${products.length === 1 ? "item" : "items"} listed from Alang and Bhavnagar, India.`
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
            {cleanSlug === "kongsberg"
              ? activeProfile.intro
              : brandInfo?.description && brandInfo.description.trim().length > 80
                ? brandInfo.description
                : activeProfile.intro}
          </p>
          <p className="text-xs text-muted-foreground">
            <strong className="text-primary">Independent Supplier Notice:</strong> We are an independent supplier. We are not an authorised {displayName} distributor. {displayName} names and part numbers are used only to identify equipment.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/contact?part=${encodeURIComponent(displayName)}`}
              className="px-5 py-2.5 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-colors"
            >
              Request a Quote
            </Link>
            <button
              type="button"
              onClick={() => {
                trackConversion("whatsapp_click", { location: "brand_intro", brand: displayName })
                window.open(
                  `https://wa.me/919376502550?text=${encodeURIComponent(`Please check availability and quote for ${displayName} marine spare parts.`)}`,
                  "_blank",
                  "noopener,noreferrer"
                )
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1da851] transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp +91 93765 02550
            </button>
          </div>
          {cleanSlug === "kongsberg" && (
            <div className="flex flex-wrap gap-2.5 pt-2 border-t border-border/70">
              <Link href="/kongsberg-rcu-controllers" className="px-4 py-2 rounded-lg bg-background border border-border text-xs font-bold text-primary hover:border-primary hover:text-accent transition-colors">
                RCU502 Controllers Hub →
              </Link>
              <Link href="/kongsberg-rio-420-modules" className="px-4 py-2 rounded-lg bg-background border border-border text-xs font-bold text-primary hover:border-primary hover:text-accent transition-colors">
                RIO 420 Modules (RMP420 / RDIOR420 / RTB420) →
              </Link>
              <Link href="/kongsberg-rio200-modules" className="px-4 py-2 rounded-lg bg-background border border-border text-xs font-bold text-primary hover:border-primary hover:text-accent transition-colors">
                RIO200 Modules (RHUB200-5 / RSER200-4) →
              </Link>
              <Link href="/blog/rcu502-vs-rcu502i-kongsberg-controller-differences" className="px-4 py-2 rounded-lg bg-background border border-border text-xs font-bold text-primary hover:border-primary hover:text-accent transition-colors">
                RCU502 vs RCU502i Guide →
              </Link>
              <Link href="/blog/rmp420-vs-rdior420-kongsberg-io-modules-comparison" className="px-4 py-2 rounded-lg bg-background border border-border text-xs font-bold text-primary hover:border-primary hover:text-accent transition-colors">
                RMP420 vs RDIOR420 Guide →
              </Link>
              <Link href="/blog/how-to-identify-marine-automation-part-nameplate" className="px-4 py-2 rounded-lg bg-accent/10 border border-accent/30 text-xs font-bold text-primary hover:bg-accent hover:text-white transition-colors">
                Nameplate Identification Guide →
              </Link>
            </div>
          )}
        </section>

        {/* Kongsberg Parts Comparison Table */}
        {cleanSlug === "kongsberg" && (
          <section className="bg-white rounded-2xl border border-border p-6 md:p-8 marine-shadow space-y-4">
            <h2 className="text-xl font-extrabold text-primary">
              Kongsberg Parts We List
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-border bg-background text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <th className="py-3 px-4">Model</th>
                    <th className="py-3 px-4">Part Number</th>
                    <th className="py-3 px-4">What It Is</th>
                    <th className="py-3 px-4">Key Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {KONGSBERG_PARTS_LIST.map((item) => {
                    const matched = products.find(
                      (p) =>
                        String(p.modelNumber || "").toLowerCase().includes(item.model.toLowerCase()) ||
                        String(p.mpn || p.sku || "").includes(item.partNumber)
                    )
                    const href = matched?.slug ? `/product/${matched.slug}` : item.fallbackHref
                    return (
                      <tr key={item.model} className="hover:bg-background/70 transition-colors">
                        <td className="py-3.5 px-4 font-bold">
                          <Link href={href} className="text-primary underline hover:text-accent">
                            {item.model}
                          </Link>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-primary">
                          {item.partNumber}
                        </td>
                        <td className="py-3.5 px-4 text-primary font-medium">{item.whatItIs}</td>
                        <td className="py-3.5 px-4 text-muted-foreground text-xs sm:text-sm">
                          {item.keyDetail}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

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

        {/* Kongsberg Module Family Guide Copy */}
        {cleanSlug === "kongsberg" && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-border p-6 marine-shadow space-y-2">
              <h2 className="text-lg font-extrabold text-primary">
                Remote Controller Unit: RCU502
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The <Link href="/product/kongsberg-rcu502-330924-remote-controller-unit" className="text-primary font-bold underline hover:text-accent">RCU502</Link> runs control functions and communicates with remote I/O in Kongsberg automation systems. Before ordering, check whether your unit is an RCU502 (330924) or an RCU502i (421768). They carry different part numbers. Send a label photo showing the revision.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-border p-6 marine-shadow space-y-2">
              <h2 className="text-lg font-extrabold text-primary">
                I/O Modules: RMP420 and RDIOR420
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The <Link href="/product/kongsberg-rmp420-306712-io-module" className="text-primary font-bold underline hover:text-accent">RMP420</Link> has 32 individually configurable field channels and a dual process bus interface for redundant communication. The <Link href="/product/kongsberg-rdior420-306713-digital-io-relay-module" className="text-primary font-bold underline hover:text-accent">RDIOR420</Link> combines 16 configurable solid-state digital channels with 16 relay channels. They are not the same module, so match the part number before replacing one.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-border p-6 marine-shadow space-y-2">
              <h2 className="text-lg font-extrabold text-primary">
                Termination, Hub and Serial Modules
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The <Link href="/product/kongsberg-rtb420-326843-termination-board" className="text-primary font-bold underline hover:text-accent">RTB420</Link> is a remote termination board. The <Link href="/product/kongsberg-rhub200-5-603442-rbus-hub-module" className="text-primary font-bold underline hover:text-accent">RHUB200-5</Link> is a hub and repeater for the RBUS network. The <Link href="/product/kongsberg-rser200-4-603444-serial-interface-module" className="text-primary font-bold underline hover:text-accent">RSER200-4</Link> connects serial devices to the automation system. For these parts, photos of the label, connectors and terminals help us confirm the match.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-border p-6 marine-shadow space-y-2">
              <h2 className="text-lg font-extrabold text-primary">
                Condition and Dispatch
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Each quote states the condition (new, unused surplus or used), the pre-dispatch inspection findings and the written warranty terms. See our{" "}
                <Link href="/warranty-and-testing" className="text-primary font-bold underline hover:text-accent">
                  Testing and Warranty
                </Link>{" "}
                page and our{" "}
                <Link href="/shipping-and-export" className="text-primary font-bold underline hover:text-accent">
                  Shipping and Export
                </Link>{" "}
                page.
              </p>
            </div>
          </section>
        )}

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
