import { Metadata } from "next"
import Link from "next/link"
import Breadcrumbs from "@/components/seo/breadcrumbs"
import { PageHero } from "@/components/common/page-hero"
import { COMPANY_INFO, SITE_URL } from "@/lib/site-config"

export const metadata: Metadata = {
  title: {
    absolute: "30-Day Return, Testing & Warranty | Corona Marine",
  },
  description:
    "How Corona Marine Parts inspects marine automation and ship spares, condition grades (new, unused surplus, used), 24-hour dispatch, and 30-day return policy.",
  keywords: [
    "marine spare parts testing process",
    "used vs new marine spare parts",
    "ship automation warranty policy",
    "Corona Marine Parts inspection",
  ],
  alternates: { canonical: "/warranty-and-testing" },
  openGraph: {
    title: "Testing Process, Condition Grades & Warranty | Corona Marine Parts",
    description:
      "How Corona Marine Parts inspects marine automation and ship spares, condition grades explained (new, unused surplus, used), and warranty & return terms.",
    url: `${SITE_URL}/warranty-and-testing`,
  },
  twitter: {
    card: "summary",
    title: "Testing Process, Condition Grades & Warranty | Corona Marine Parts",
    description: "Condition grades, inspection steps, and written warranty terms for marine spares.",
  },
}

export default function WarrantyAndTestingPage() {
  return (
    <main className="min-h-screen pb-20 bg-background">
      <PageHero
        title="Testing, Condition & Warranty"
        subtitle="Transparent inspection steps, clear condition grades, and our 30-day return and replacement policy."
        image="/industrial-electronics-new.png"
        compact
      />

      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ label: "Testing & Warranty", href: "/warranty-and-testing" }]} />

        <div className="bg-white rounded-2xl border border-border marine-shadow p-7 sm:p-10 md:p-12 space-y-6 text-sm sm:text-[15px] text-muted-foreground leading-relaxed mt-4">
          <h2 className="text-xl font-extrabold text-primary">1. Inspection &amp; Testing Process</h2>
          <p>
            Every spare part sourced from Alang Shipyard undergoes physical inspection at our Bhavnagar facility before listing and dispatch:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Verification of manufacturer, model, part number, and serial nameplate details.</li>
            <li>Visual check of connectors, PCB boards, housings, seals, and terminals for corrosion or physical damage.</li>
            <li>Cleaning, power-on / bench checks where applicable for control units and electronics, and pre-dispatch photo verification.</li>
          </ul>

          <h2 className="text-xl font-extrabold text-primary pt-2">2. Condition Grades</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-primary">New:</strong> Unused OEM or surplus equipment in original or unused condition.</li>
            <li><strong className="text-primary">Unused Surplus:</strong> Unused marine spares held in clean shelf stock with original factory build.</li>
            <li><strong className="text-primary">Used:</strong> Removed from commercial vessels, cleaned, inspected, and verified for physical condition as shown in pre-dispatch photos.</li>
          </ul>

          <h2 className="text-xl font-extrabold text-primary pt-2">3. 30-Day Return &amp; Warranty Policy</h2>
          <p>
            Every spare part supplied by Corona Marine Parts includes our <strong className="text-primary">30-day return &amp; replacement guarantee</strong> for defective, dead-on-arrival (DOA), or mismatched units, alongside item-specific warranty coverage stated clearly on your quotation. To initiate a return within 30 days of delivery, contact our team with your invoice number, unit photos, and inspection notes; returned parts must retain original tamper-evident seals and undamaged connectors. If an item arrives damaged in transit, report it within 48 hours of delivery with photos of the outer packaging and unit.
          </p>

          <h2 className="text-xl font-extrabold text-primary pt-2">4. Pre-Dispatch Verification Before Shipping</h2>
          <p>
            Prior to dispatch from Bhavnagar, we provide crisp photographs showing the unit front panel, manufacturer label/part number plate, connector pins or terminal strips, and protective ESD export packing. Ship managers and electro-technical officers can verify model suffixes, hardware revisions, and physical condition before shipment release. See our{" "}
            <Link href="/shipping-and-export" className="text-primary font-bold underline hover:text-accent">
              Shipping &amp; Worldwide Export Guide
            </Link>{" "}
            or{" "}
            <Link href="/blog/how-to-identify-marine-automation-part-nameplate" className="text-primary font-bold underline hover:text-accent">
              Nameplate Identification Checklist
            </Link>
            .
          </p>

          <div className="pt-4 flex flex-wrap gap-3">
            <Link href="/products" className="px-6 py-3 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-colors">
              Browse Inventory
            </Link>
            <Link href="/contact" className="px-6 py-3 rounded-lg border-2 border-primary text-primary text-xs font-bold uppercase tracking-wider hover:bg-primary hover:text-white transition-colors">
              Ask About a Part
            </Link>
          </div>
          <p className="text-xs pt-5 border-t border-border">
            {COMPANY_INFO.name} · {COMPANY_INFO.fullAddress} · {COMPANY_INFO.phoneDisplay}
          </p>
        </div>
      </div>
    </main>
  )
}
