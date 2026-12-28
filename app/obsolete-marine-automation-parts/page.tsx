import { Metadata } from "next"
import Link from "next/link"
import Breadcrumbs from "@/components/seo/breadcrumbs"
import FaqStructuredData from "@/components/seo/faq-schema"
import { PageHero } from "@/components/common/page-hero"
import { FaqSection } from "@/components/boty/faq-section"
import { COMPANY_INFO, SITE_URL } from "@/lib/site-config"

export const metadata: Metadata = {
  title: {
    absolute: "Obsolete Marine Automation Spares | Corona Marine",
  },
  description:
    "Source obsolete marine automation parts, discontinued PLC cards, I/O modules, and hard-to-find ship electronics from Alang, India. Send your part number and nameplate photo.",
  keywords: [
    "obsolete marine automation parts",
    "hard to find ship spares",
    "discontinued marine electronics India",
    "Alang ship spares sourcing",
    "obsolete Kongsberg ABB Siemens ship parts",
  ],
  alternates: {
    canonical: "/obsolete-marine-automation-parts",
  },
  openGraph: {
    title: "Obsolete Marine Automation Parts Sourcing | Corona Marine Parts",
    description:
      "Sourcing discontinued ship automation modules, bridge electronics, alarm panels, and marine PCB boards from Alang, Bhavnagar, India.",
    url: `${SITE_URL}/obsolete-marine-automation-parts`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Obsolete Marine Automation Parts | Corona Marine Parts",
    description:
      "Send your nameplate photo or part number to source obsolete shipboard automation spares.",
  },
}

const SOURCING_FAQS = [
  {
    question: "What details should I send to source an obsolete marine automation part?",
    answer:
      "Share the maker name, model, exact printed part number (with dashes/suffixes), hardware revision, and clear photos showing the unit nameplate and rear connectors.",
  },
  {
    question: "Can you help if an OEM part number has been discontinued or superseded?",
    answer:
      "Yes. We check our Bhavnagar warehouse stock and Alang yard sourcing network for identical part numbers and revisions before checking vetted alternates.",
  },
  {
    question: "What condition are discontinued marine spares supplied in?",
    answer:
      "Depending on unit availability, spares are offered in unused surplus or inspected used condition—clearly stated with photos on your written quote.",
  },
]

const OBSOLETE_FAMILIES = [
  {
    system: "Engine Room Automation System",
    examples: "Kongsberg RCU502, Hyundai SAU 8810, Wartsila RM401 / DEM401, SELCO C6200, Schaller MK5",
    href: "/engine-room-automation-solutions",
  },
  {
    system: "Kongsberg / Norcontrol",
    examples: "RCU502, RMP420, RDIOR420, RTB420, RHUB200-5, RSER200-4, SAU-8810",
    href: "/brand/kongsberg",
  },
  {
    system: "Marine Fire Alarm Panels",
    examples: "Consilium Salwico CS3000 / NSAC-1, SPK-2, UTK-2, Nittan NSAC-1, Safetec SDS-48, Eltek AFC.04/05",
    href: "/marine-fire-alarm-panel",
  },
  {
    system: "Engine Control & Governors",
    examples: "Woodward 2301D, IMO alarm panels, Hyundai alarm indication panels",
    href: "/products/engine-alarms",
  },
  {
    system: "PLC, Drives & Barriers",
    examples: "Siemens SIMATIC S5/S7, ABB Advant boards, MTL intrinsic safety barriers",
    href: "/products/plc-and-io-modules",
  },
  {
    system: "Tank Level & ODME Monitors",
    examples: "Panasia PA1300 / AU2032, Musasino MEW-113, VAF OILCON, CleanTrack 1000",
    href: "/products/odme-oil-discharge-monitoring",
  },
  {
    system: "Marine PCBs & Displays",
    examples: "Bridge monitors, amplifier PCBs, steering flat dual pump panels",
    href: "/products/pcb-cards",
  },
]

export default function ObsoleteMarineAutomationPage() {
  return (
    <main className="min-h-screen pb-20 bg-background">
      <FaqStructuredData faqs={SOURCING_FAQS} />

      <PageHero
        eyebrow="Alang Yard Sourcing · Worldwide Dispatch"
        title="Obsolete Marine Automation Parts"
        subtitle="Source discontinued PLC cards, I/O modules, alarm panels, and bridge electronics directly from Alang Shipyard and surplus vessel stock."
        image="/marine-automation-new.png"
        compact
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            { label: "Obsolete Spares Sourcing", href: "/obsolete-marine-automation-parts" },
          ]}
        />

        <div className="bg-white rounded-2xl border border-border p-7 md:p-10 marine-shadow flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
            Send us the maker, exact part number, revision, and a nameplate photo so our Bhavnagar team can check live shelves and Alang vessel removals—and share real unit photos with written 30-day return terms.
          </p>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-colors"
            >
              Send Part Photo
            </Link>
            <Link
              href="/products/engine-room-automation-system"
              className="px-6 py-3 rounded-lg border border-border text-primary text-xs font-bold uppercase tracking-wider hover:border-primary transition-colors"
            >
              Engine Room Systems
            </Link>
            <Link
              href="/stock-list"
              className="px-6 py-3 rounded-lg border-2 border-primary text-primary text-xs font-bold uppercase tracking-wider hover:bg-primary hover:text-white transition-colors"
            >
              Stock List
            </Link>
          </div>
        </div>

        {/* Reference Table */}
        <section className="bg-white rounded-2xl border border-border p-6 md:p-8 marine-shadow space-y-5">
          <h2 className="text-xl font-extrabold text-primary">
            Discontinued Systems &amp; Spares We Frequently Source
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border bg-background text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="py-3.5 px-4">Automation Family / System</th>
                  <th className="py-3.5 px-4">Common Part Numbers &amp; Units</th>
                  <th className="py-3.5 px-4 text-right">Browse Hub</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {OBSOLETE_FAMILIES.map((row) => (
                  <tr key={row.system} className="hover:bg-background/70 transition-colors">
                    <td className="py-4 px-4 font-bold text-primary">{row.system}</td>
                    <td className="py-4 px-4 text-muted-foreground text-xs sm:text-sm">
                      {row.examples}
                    </td>
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <Link
                        href={row.href}
                        className="text-primary font-bold text-xs hover:text-accent transition-colors"
                      >
                        Explore →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4 Steps */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              step: "01",
              title: "Send Nameplate Photo",
              body: "Share maker, model, full part number, revision letter, and connector photos.",
            },
            {
              step: "02",
              title: "Yard & Stock Check",
              body: "Our Bhavnagar sourcing team checks active shelves and Alang vessel removals.",
            },
            {
              step: "03",
              title: "Inspect & Quote",
              body: "Receive real photos of the matched unit, condition grade, warranty note, and price.",
            },
            {
              step: "04",
              title: "Export Dispatch",
              body: "Antistatic packing and air courier / freight dispatch worldwide from Gujarat, India.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-xl border border-border p-6 marine-shadow space-y-2"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary text-white text-[11px] font-bold">
                Step {item.step}
              </span>
              <h3 className="text-base font-bold text-primary pt-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
            </div>
          ))}
        </section>

        <div className="bg-primary-dark text-white rounded-2xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold">Need Urgent Vessel-Down Sourcing?</h2>
            <p className="text-sm text-white/75">
              Reach our Alang / Bhavnagar desk directly at {COMPANY_INFO.phoneDisplay} or{" "}
              {COMPANY_INFO.email}.
            </p>
          </div>
          <Link
            href="/blog/how-to-identify-marine-automation-part-nameplate"
            className="px-6 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shrink-0"
          >
            Read Nameplate Guide
          </Link>
        </div>

        <FaqSection faqs={SOURCING_FAQS} compact heading="Obsolete Marine Spares — FAQs" />
      </div>
    </main>
  )
}
