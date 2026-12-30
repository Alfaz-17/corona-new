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

export const revalidate = 3600

const PAGE_TITLE = formatAbsoluteSeoTitle(
  "Engine Room Automation Solutions & Systems | Corona Marine",
  60
)

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description:
    "Engine room automation solutions & engine room automation system spares: RCU/RIO, SAU 8810, AVRs & alarm panels. 24h air courier to Singapore, USA & ports.",
  keywords: [
    "engine room automation solutions",
    "engine room automation system",
    "engine room automation solutions Singapore",
    "ship engine room automation spares",
    "ECR alarm monitoring system",
    "UMS marine automation spare parts",
    "Kongsberg RCU502 RIO420 Hyundai SAU 8810",
    "Wartsila RM401 Schaller MK5 SELCO C6200",
    "Corona Marine Parts Singapore USA dispatch",
  ],
  alternates: {
    canonical: "/engine-room-automation-solutions",
  },
  openGraph: {
    title: PAGE_TITLE,
    description:
      "Inspected engine room automation system modules, signal acquisition boards, engine alarm panels & generator AVRs. 24h air shipping to Singapore, USA & ports.",
    url: `${SITE_URL}/engine-room-automation-solutions`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/marine-automation-new.png`,
        width: 1200,
        height: 630,
        alt: "Engine Room Automation Solutions & System Spares - Corona Marine Parts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description:
      "Engine room automation solutions, ECR controllers, I/O cards & alarm monitoring spares with 24h express courier to Singapore, USA & worldwide ports.",
    images: [`${SITE_URL}/marine-automation-new.png`],
  },
}

const ENGINE_ROOM_FAQS = [
  {
    question: "What hardware is covered under your engine room automation solutions?",
    answer:
      "We supply replacement modules across every engine room automation system layer: distributed I/O controllers (Kongsberg RCU502, RMP420, RDIOR420, RTB420, RHUB200-5), signal acquisition units (Hyundai/Norcontrol SAU 8810, Wartsila RM401/DEM401), exhaust and RPM monitors (STX TM-01, Komeco ESP-2000-A), crankcase oil mist evaluators (Schaller MK5), generator AVRs, and machinery-space fire panels.",
  },
  {
    question: "Can you supply obsolete engine room automation system modules?",
    answer:
      "Yes. Sourcing directly from decommissioned commercial vessels at Alang Shipyard allows us to supply legacy and discontinued engine control room electronics that OEMs no longer manufacture, backed by clear nameplate photos and a 30-day return policy.",
  },
  {
    question: "How do I confirm hardware compatibility for my vessel's ECR rack?",
    answer:
      "Share your equipment maker, model number, complete part code, hardware revision, and clear front/nameplate photographs. Our technical desk verifies exact part numbers and terminal layouts before confirming your quote.",
  },
  {
    question: "Do you ship engine room automation spares to Singapore and the United States?",
    answer:
      "Yes. Confirmed in-stock spares dispatch within 24 hours from Bhavnagar/Alang, Gujarat in ESD anti-static export packaging via express DHL, FedEx, or air freight to Singapore (PSA Tuas, Jurong, Marina Wharf & ship agents), United States ports (Houston, New Orleans, Savannah, Miami, Los Angeles, Seattle), Rotterdam, Dubai, and Piraeus.",
  },
]

const SUBSYSTEM_MATRIX = [
  {
    subsystem: "Distributed RCU & Remote I/O Buses",
    role: "Real-time ECR propulsion control, dual-bus telemetry & relay termination",
    keyUnits: "Kongsberg RCU502 (330924), RMP420, RDIOR420, RTB420, RHUB200-5, RSER200-4",
    href: "/kongsberg-rcu-controllers",
    cta: "Kongsberg RCU Hub →",
  },
  {
    subsystem: "Signal Acquisition & Control PCBs",
    role: "Machinery analog/digital channel scanning & tank gauging processor boards",
    keyUnits: "Hyundai Nor Control SAU 8810, PRU-4 PNU, Wartsila RM401, DEM401 2711304320, Honeywell TA3840C",
    href: "/products/plc-and-io-modules",
    cta: "PLC & I/O Modules →",
  },
  {
    subsystem: "Engine RPM, Exhaust & Oil Mist Alarms",
    role: "Cylinder exhaust gas supervision, shaft speed & crankcase safety interlocks",
    keyUnits: "Komeco ESP-2000-A, STX Engine TM-01, Schaller / Dr. Kuhn MK5",
    href: "/products/engine-alarms",
    cta: "Engine Alarms →",
  },
  {
    subsystem: "Generator AVR & Switchboard Power",
    role: "Auxiliary alternator voltage regulation, differential protection & 24V DC power",
    keyUnits: "SELCO C6200, SELCO FlexGen UI, SELCO T2900, AVK Cosimat N, Leroy-Somer R448 LSB, Phoenix QUINT 24V",
    href: "/products/automatic-voltage-regulators",
    cta: "AVR & Switchboard →",
  },
  {
    subsystem: "Process Sensors, Pressure & Temperature",
    role: "Lube oil pressure switches, 4-20 mA DP transmitters & heater controllers",
    keyUnits: "Rosemount 3051CD2A, Nagano Keiki C430-288, SMC ISG 220-031, KINAX WT707, Nakakita TE2-36",
    href: "/products/marine-automation-sensors",
    cta: "Marine Sensors →",
  },
  {
    subsystem: "Purifier, ODME & 15ppm Bilge Systems",
    role: "Oily water separator alarms, freshwater salinometers & MARPOL monitors",
    keyUnits: "Fellow Kogyo FOCAS-1800, Alfa Laval DS21, Brannstrom CleanTrack 1000, VAF OILCON",
    href: "/products/odme-oil-discharge-monitoring",
    cta: "ODME & Bilge Spares →",
  },
  {
    subsystem: "Machinery Space Fire Alarm Panels",
    role: "Engine room addressable fire loops, smoke extraction & repeater panels",
    keyUnits: "Consilium CS3000, Consilium NSAC-1, SPK-2, Safetec SDS-48, Eltek AFC.04/05",
    href: "/marine-fire-alarm-panel",
    cta: "Marine Fire Alarm Panels →",
  },
]

export default async function EngineRoomAutomationSolutionsPage() {
  const seoProfile = getCategorySeoProfile("engine-room-automation-system")
  const categoryObj = await getCategoryBySlugOrId("engine-room-automation-system")
  const matchedProducts = await getProductsForCategory(categoryObj, seoProfile)

  return (
    <main className="min-h-screen pb-20 bg-background">
      <ItemListStructuredData
        products={matchedProducts.slice(0, 24)}
        listName="Engine Room Automation Solutions & Spares"
        listUrl={`${SITE_URL}/engine-room-automation-solutions`}
      />
      <FaqStructuredData faqs={ENGINE_ROOM_FAQS} />

      <PageHero
        eyebrow="ECR & UMS Hardware · 24h Air Dispatch to Singapore, USA & Global Ports"
        title="Engine Room Automation Solutions & System Spares"
        subtitle="Keep your vessel engine room automation system running with inspected I/O cards, ECR alarm panels, RPM/exhaust monitors, generator AVRs, and marine fire alarm panels—shipped worldwide from India within 24 hours."
        image="/marine-automation-new.png"
        compact
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: "Products", href: "/products" },
            { label: "Engine Room Automation System", href: "/products/engine-room-automation-system" },
            { label: "Engine Room Automation Solutions", href: "/engine-room-automation-solutions" },
          ]}
        />

        {/* Overview + Quick Actions */}
        <section className="bg-white rounded-2xl border border-border p-6 md:p-9 marine-shadow grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-primary">
              Complete Spare Coverage for Marine Engine Room Automation Systems
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Modern commercial vessels rely on tightly integrated <strong>engine room automation solutions</strong> combining remote I/O cabinets, signal acquisition boards, main engine safety monitors, switchboard AVRs, and machinery-space fire detection loops. From our Bhavnagar warehouse beside Alang Shipyard, Corona Marine Parts supplies inspected new, unused surplus, and used spares—dispatched within 24 hours by DHL/FedEx air courier to <strong>Singapore (PSA, Tuas &amp; Jurong)</strong>, <strong>United States ports (Houston, New Orleans, Savannah &amp; Seattle)</strong>, Europe, and the Middle East under a written 30-day return policy.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href="/products/engine-room-automation-system"
              className="px-5 py-3 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-wider text-center hover:bg-primary-light transition-colors"
            >
              Browse Category Catalog →
            </Link>
            <Link
              href="/contact?part=Engine+Room+Automation+System"
              className="px-5 py-3 rounded-lg bg-accent text-white text-xs font-bold uppercase tracking-wider text-center hover:bg-accent-dark transition-colors"
            >
              Send Nameplate Photo for Quote
            </Link>
          </div>
        </section>

        {/* Engine Room Automation System Architecture Matrix */}
        <section className="bg-white rounded-2xl border border-border p-6 md:p-8 marine-shadow space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold text-primary">
              Engine Room Automation System Subsystems &amp; Interlinked Hubs
            </h2>
            <Link
              href="/blog/engine-room-automation-system-solutions-guide"
              className="text-xs font-bold text-accent hover:underline"
            >
              Read Full Technical Guide →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-border bg-background text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="py-3.5 px-4">Subsystem</th>
                  <th className="py-3.5 px-4">System Function</th>
                  <th className="py-3.5 px-4">Stocked Models &amp; Hardware</th>
                  <th className="py-3.5 px-4 text-right">Category / Hub</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {SUBSYSTEM_MATRIX.map((row) => (
                  <tr key={row.subsystem} className="hover:bg-background/70 transition-colors">
                    <td className="py-4 px-4 font-bold text-primary">{row.subsystem}</td>
                    <td className="py-4 px-4 text-xs sm:text-sm text-muted-foreground">{row.role}</td>
                    <td className="py-4 px-4 font-mono text-xs text-primary/90">{row.keyUnits}</td>
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <Link
                        href={row.href}
                        className="text-xs font-bold text-primary hover:text-accent transition-colors"
                      >
                        {row.cta}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Live Catalog Matches */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-extrabold text-primary">
                Engine Room Automation Stock ({matchedProducts.length} Units)
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Live inventory matching ECR control racks, signal acquisition units, sensors, AVRs, and monitoring panels.
              </p>
            </div>
            <Link
              href="/products/engine-room-automation-system"
              className="text-xs font-bold text-accent hover:underline"
            >
              Open Full Engine Room Category →
            </Link>
          </div>

          {matchedProducts.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {matchedProducts.slice(0, 12).map((product: any) => (
                <ProductCard key={product._id} product={product} tone="light" />
              ))}
            </div>
          )}
        </section>

        {/* Topic Cluster Cross-Links */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/products/engine-room-automation-system"
            className="bg-white rounded-xl border border-border p-5 marine-shadow hover:border-primary transition-all space-y-1.5 block"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent block">
              Product Category
            </span>
            <h3 className="text-sm font-extrabold text-primary">
              Engine Room Automation System
            </h3>
            <p className="text-xs text-muted-foreground">
              Filter all ECR automation controllers, PCB boards, and alarm monitors.
            </p>
          </Link>

          <Link
            href="/marine-fire-alarm-panel"
            className="bg-white rounded-xl border border-border p-5 marine-shadow hover:border-primary transition-all space-y-1.5 block"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent block">
              Machinery Safety Hub
            </span>
            <h3 className="text-sm font-extrabold text-primary">
              Marine Fire Alarm Panel Stock
            </h3>
            <p className="text-xs text-muted-foreground">
              Consilium CS3000, NSAC-1, Safetec SDS-48, Ravel RE-104 &amp; Eltek repeaters.
            </p>
          </Link>

          <Link
            href="/blog/engine-room-automation-system-solutions-guide"
            className="bg-white rounded-xl border border-border p-5 marine-shadow hover:border-primary transition-all space-y-1.5 block"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent block">
              Technical Guide
            </span>
            <h3 className="text-sm font-extrabold text-primary">
              ECR Automation System Guide
            </h3>
            <p className="text-xs text-muted-foreground">
              Step-by-step revision matching and subsystem sourcing checklist.
            </p>
          </Link>

          <Link
            href="/obsolete-marine-automation-parts"
            className="bg-white rounded-xl border border-border p-5 marine-shadow hover:border-primary transition-all space-y-1.5 block"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent block">
              Alang Sourcing
            </span>
            <h3 className="text-sm font-extrabold text-primary">
              Obsolete Marine Automation Parts
            </h3>
            <p className="text-xs text-muted-foreground">
              Source discontinued ECR modules by part number or nameplate photo.
            </p>
          </Link>
        </section>

        {/* Bottom Dark CTA */}
        <div className="bg-primary-dark text-white rounded-2xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold">
              Need Urgent Engine Room Automation Spares at Next Port?
            </h2>
            <p className="text-sm text-white/75">
              Email our Alang / Bhavnagar supply desk at {COMPANY_INFO.email} or send your part number for 24-hour dispatch options.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shrink-0"
          >
            Request Urgent Quote
          </Link>
        </div>

        <FaqSection
          faqs={ENGINE_ROOM_FAQS}
          compact
          heading="Engine Room Automation Solutions — FAQs"
        />
      </div>
    </main>
  )
}
