import { Metadata } from "next"
import Link from "next/link"
import Breadcrumbs from "@/components/seo/breadcrumbs"
import FaqStructuredData from "@/components/seo/faq-schema"
import ItemListStructuredData from "@/components/seo/item-list-structured-data"
import { PageHero } from "@/components/common/page-hero"
import { FaqSection } from "@/components/boty/faq-section"
import { ProductCard } from "@/components/product-card"
import { getCategoryBySlugOrId, getProductsForCategory } from "@/lib/catalog-data"
import { getCategorySeoProfile } from "@/lib/category-seo"
import { COMPANY_INFO, formatAbsoluteSeoTitle, SITE_URL } from "@/lib/site-config"
import { getProductSlug } from "@/lib/utils"

export const revalidate = 3600

const PAGE_TITLE = formatAbsoluteSeoTitle(
  "Marine Fire Alarm Panel & Detection System | Corona Marine",
  60
)

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description:
    "Marine fire detection system & fire alarm panel spares: Consilium CS3000, NSAC-1, Nittan, Safetec SDS-48 & Eltek. 24h air courier to USA, Singapore & ports.",
  keywords: [
    "marine fire detection system",
    "marine fire alarm panel",
    "marine fire alarm panels",
    "ship fire detection system spares",
    "ship fire alarm control panel",
    "Consilium CS3000 marine fire alarm panel",
    "Consilium Salwico NSAC-1 SPK-2 UTK-2",
    "Nittan NSAC-1 Ravel RE-104 fire alarm panel",
    "Safetec SDS-48 smoke detection panel",
    "Eltek AFC.04 AFC.05 repeater panel",
  ],
  alternates: {
    canonical: "/marine-fire-alarm-panel",
  },
  openGraph: {
    title: PAGE_TITLE,
    description:
      "Inspected marine fire detection system spares, bridge repeaters & alarm loop cards. 24h DHL/FedEx air export to United States, Singapore & global ports.",
    url: `${SITE_URL}/marine-fire-alarm-panel`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/products-hero.png`,
        width: 1200,
        height: 630,
        alt: "Marine Fire Alarm Panel & Detection System Inventory - Corona Marine Parts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description:
      "Consilium CS3000, NSAC-1, Nittan, Ravel RE-104, Safetec SDS-48 & Eltek marine fire detection system stock with 24h courier to USA, Singapore & ports.",
    images: [`${SITE_URL}/products-hero.png`],
  },
}

const FIRE_PANEL_FAQS = [
  {
    question: "Which marine fire alarm panel models do you supply from Alang?",
    answer:
      "We supply complete marine fire alarm panels, repeater units, and modular rack cards including Consilium Salwico CS3000, NSAC-1, UTK-2/LPK-2/SPK-2 racks, Nittan NSAC-1 addressable panels, Ravel RE-104 zone panels, Safetec SDS-48 smoke extraction cabinets, Safetec BG02.600 power modules, and Eltek AFC.04/AFC.05 bridge repeaters.",
  },
  {
    question: "How do I avoid a mismatch between Consilium NSAC-1 and Nittan NSAC-1?",
    answer:
      "Send clear photos of the front faceplate, internal PCB label, OEM maker marking, and terminal strips. Our Bhavnagar technical team confirms exact OEM identity, loop type (conventional vs addressable), and hardware revision before confirming your order.",
  },
  {
    question: "Do fire alarm panels integrate with the vessel engine room automation system?",
    answer:
      "Yes. Bridge and machinery-space fire alarm panels link into Engine Control Room (ECR) alarm and monitoring racks via potential-free relay outputs or serial interfaces to signal machinery-space fire and CO2 pre-discharge alarms.",
  },
  {
    question: "What inspection checks and shipping terms apply to USA, Singapore & global ports?",
    answer:
      "All marine fire detection system panels and cards undergo nameplate matching, terminal/display inspection, pre-dispatch photos, ESD anti-static export packing, and 24-hour DHL/FedEx air courier dispatch from India to United States ports (Houston, New Orleans, Miami, Savannah, Seattle), Singapore (PSA), Rotterdam, Dubai, and global shipyards under a written 30-day return policy.",
  },
]

const PANEL_MODELS = [
  {
    brand: "Consilium",
    model: "CS3000",
    type: "Addressable Main Fire Alarm Control Panel",
    role: "Primary wheelhouse / ECR fire alarm loop controller & operator panel",
    pattern: /cs3000/i,
  },
  {
    brand: "Consilium / Salwico",
    model: "NSAC-1",
    type: "Marine Fire Alarm System Control Panel",
    role: "Multi-zone vessel fire alarm control cabinet & relay supervision",
    pattern: /consilium-nsac1/i,
  },
  {
    brand: "Nittan",
    model: "NSAC-1",
    type: "Addressable Marine Fire Alarm Control Panel",
    role: "Addressable loop controller for machinery spaces & accommodation",
    pattern: /nittan-nsac1/i,
  },
  {
    brand: "Ravel",
    model: "RE-104",
    type: "Conventional Marine Fire Alarm Panel",
    role: "Zone fire alarm panel for auxiliary compartments & workboats",
    pattern: /ravel|re-?104/i,
  },
  {
    brand: "Consilium Salwico",
    model: "UTK-2 / LPK-2 / SPK-2",
    type: "Modular Rack & Indicator Module",
    role: "Plug-in loop, power & indicator boards for Salwico cabinets",
    pattern: /utk[-_]?2|lpk[-_]?2|spk[-_]?2/i,
  },
  {
    brand: "Eltek",
    model: "AFC.04 / AFC.05",
    type: "Fire & Smoke Detection Repeater",
    role: "Remote bridge & ECR fire detection repeater display panel",
    pattern: /eltek|afc\.?04|afc\.?05/i,
  },
  {
    brand: "Safetec",
    model: "SDS-48 & BG02.600",
    type: "Sample Extraction Smoke Detection Panel",
    role: "Cargo hold smoke sampling control cabinet & power control module",
    pattern: /sds[-_]?48|bg02\.?600|safetec/i,
  },
]

function matchesModel(product: any, regex: RegExp): boolean {
  const haystack = [
    product.slug,
    product.title,
    product.brandName,
    product.brand?.name,
    product.modelNumber,
    product.mpn,
    product.sku,
  ]
    .filter(Boolean)
    .join(" ")
  return regex.test(haystack)
}

export default async function MarineFireAlarmPanelPage() {
  const seoProfile = getCategorySeoProfile("marine-fire-alarm-system")
  const categoryObj = await getCategoryBySlugOrId("marine-fire-alarm-system")
  const matchedProducts = await getProductsForCategory(categoryObj, seoProfile)

  return (
    <main className="min-h-screen pb-20 bg-background">
      <ItemListStructuredData
        products={matchedProducts}
        listName="Marine Fire Alarm Panel Inventory"
        listUrl={`${SITE_URL}/marine-fire-alarm-panel`}
      />
      <FaqStructuredData faqs={FIRE_PANEL_FAQS} />

      <PageHero
        eyebrow="SOLAS Fire Detection · 24h Air Export to USA, Singapore & Global Ports"
        title="Marine Fire Alarm Panel & Detection System Spares"
        subtitle="Consilium CS3000, NSAC-1, Salwico SPK-2/UTK-2, Nittan NSAC-1, Ravel RE-104, Safetec SDS-48 & Eltek marine fire detection system spares ready for 24-hour dispatch to United States, Singapore, and worldwide ports."
        image="/products-hero.png"
        compact
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: "Products", href: "/products" },
            { label: "Marine Fire Alarm System", href: "/products/marine-fire-alarm-system" },
            { label: "Marine Fire Alarm Panel", href: "/marine-fire-alarm-panel" },
          ]}
        />

        {/* Intro & Action Row */}
        <section className="bg-white rounded-2xl border border-border p-6 md:p-9 marine-shadow grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-primary">
              Bridge, Accommodation &amp; Engine Room Marine Fire Alarm Panels
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Keeping vessel safety compliant depends on matching the exact <strong>marine fire detection system</strong> controller, <strong>marine fire alarm panel</strong>, repeater display, or plug-in loop card for your installed system. Corona Marine Parts supplies inspected fire and smoke detection panels from Bhavnagar near Alang Shipyard—with 24-hour air courier export to United States ports (Houston, New Orleans, Savannah, Miami, Seattle), Singapore (PSA), and global repair yards, interfacing cleanly with your vessel&apos;s{" "}
              <Link
                href="/engine-room-automation-solutions"
                className="text-primary font-bold underline hover:text-accent"
              >
                engine room automation system
              </Link>
              .
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href="/products/marine-fire-alarm-system"
              className="px-5 py-3 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-wider text-center hover:bg-primary-light transition-colors"
            >
              Browse Fire Alarm Category →
            </Link>
            <Link
              href="/contact?part=Marine+Fire+Alarm+Panel"
              className="px-5 py-3 rounded-lg bg-accent text-white text-xs font-bold uppercase tracking-wider text-center hover:bg-accent-dark transition-colors"
            >
              Send Panel Label Photo
            </Link>
          </div>
        </section>

        {/* Panel Comparison Table */}
        <section className="bg-white rounded-2xl border border-border p-6 md:p-8 marine-shadow space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold text-primary">
              Marine Fire Alarm Panel Models &amp; Stock Lookup
            </h2>
            <Link
              href="/blog/marine-fire-alarm-panels-smoke-detection-spares-guide"
              className="text-xs font-bold text-accent hover:underline"
            >
              Marine Fire Detection System: Types &amp; Guide →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[660px]">
              <thead>
                <tr className="border-b border-border bg-background text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="py-3.5 px-4">OEM / Brand</th>
                  <th className="py-3.5 px-4">Panel / Module</th>
                  <th className="py-3.5 px-4">System Type &amp; Role</th>
                  <th className="py-3.5 px-4 text-right">Stock Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {PANEL_MODELS.map((row) => {
                  const directMatch = matchedProducts.find((p: any) => matchesModel(p, row.pattern))
                  return (
                    <tr key={`${row.brand}-${row.model}`} className="hover:bg-background/70 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-primary whitespace-nowrap">
                        {row.brand}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs font-bold text-primary whitespace-nowrap">
                        {row.model}
                      </td>
                      <td className="py-3.5 px-4 text-xs sm:text-sm text-muted-foreground">
                        <strong className="text-primary font-semibold">{row.type}:</strong> {row.role}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        {directMatch ? (
                          <Link
                            href={`/product/${getProductSlug(directMatch)}`}
                            className="inline-block px-3.5 py-1.5 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary-light transition-colors"
                          >
                            View Unit
                          </Link>
                        ) : (
                          <Link
                            href={`/contact?part=${encodeURIComponent(`${row.brand} ${row.model} Fire Alarm Panel`)}`}
                            className="inline-block px-3.5 py-1.5 rounded-lg border border-primary text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors"
                          >
                            Check Stock
                          </Link>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Live Fire Alarm Panels Inventory */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold text-primary">
              Stocked Marine Fire Alarm Panels &amp; Modules ({matchedProducts.length})
            </h2>
            <Link
              href="/brand/consilium"
              className="text-xs font-bold text-accent hover:underline"
            >
              All Consilium Salwico Spares →
            </Link>
          </div>

          {matchedProducts.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {matchedProducts.map((product: any) => (
                <ProductCard key={product._id} product={product} tone="light" />
              ))}
            </div>
          )}
        </section>

        {/* Interlinked Categories & Technical Resources */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/products/marine-fire-alarm-system"
            className="bg-white rounded-xl border border-border p-5 marine-shadow hover:border-primary transition-all space-y-1.5 block"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent block">
              Category Hub
            </span>
            <h3 className="text-sm font-extrabold text-primary">Marine Fire Alarm System</h3>
            <p className="text-xs text-muted-foreground">
              Browse all fire panels, smoke cabinets, and detector modules.
            </p>
          </Link>

          <Link
            href="/engine-room-automation-solutions"
            className="bg-white rounded-xl border border-border p-5 marine-shadow hover:border-primary transition-all space-y-1.5 block"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent block">
              ECR Integration
            </span>
            <h3 className="text-sm font-extrabold text-primary">
              Engine Room Automation Solutions
            </h3>
            <p className="text-xs text-muted-foreground">
              Explore machinery space monitoring, RCU/RIO controllers &amp; alarms.
            </p>
          </Link>

          <Link
            href="/products/engine-room-automation-system"
            className="bg-white rounded-xl border border-border p-5 marine-shadow hover:border-primary transition-all space-y-1.5 block"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent block">
              Automation Spares
            </span>
            <h3 className="text-sm font-extrabold text-primary">
              Engine Room Automation System
            </h3>
            <p className="text-xs text-muted-foreground">
              ECR control boards, AVR units, exhaust &amp; safety monitors.
            </p>
          </Link>

          <Link
            href="/blog/marine-fire-alarm-panels-smoke-detection-spares-guide"
            className="bg-white rounded-xl border border-border p-5 marine-shadow hover:border-primary transition-all space-y-1.5 block"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent block">
              Engineering Guide
            </span>
            <h3 className="text-sm font-extrabold text-primary">
              Marine Fire Detection System Guide
            </h3>
            <p className="text-xs text-muted-foreground">
              Detector working principles, SOLAS panel types &amp; slot matching.
            </p>
          </Link>
        </section>

        {/* Bottom Dark CTA */}
        <div className="bg-primary-dark text-white rounded-2xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold">
              Need an Urgent Replacement Marine Fire Alarm Panel?
            </h2>
            <p className="text-sm text-white/75">
              Send your cabinet label or PCB revision photo to {COMPANY_INFO.email} or via our{" "}
              <Link href="/contact" className="underline font-bold text-white">quote form</Link>{" "}
              for pre-dispatch photos and 24-hour dispatch options.
            </p>
          </div>
          <Link
            href="/contact?part=Marine+Fire+Alarm+Panel"
            className="px-6 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shrink-0"
          >
            Request Urgent Quote
          </Link>
        </div>

        <FaqSection
          faqs={FIRE_PANEL_FAQS}
          compact
          heading="Marine Fire Alarm Panel — FAQs"
        />
      </div>
    </main>
  )
}
