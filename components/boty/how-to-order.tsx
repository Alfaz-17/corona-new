"use client"

import Link from "next/link"
import { Search, ShieldCheck, Camera, Plane, ArrowRight } from "lucide-react"
import { trackConversion } from "@/lib/analytics"

const ORDER_STEPS = [
  {
    step: "01",
    title: "Send Maker, Model & Part No.",
    description:
      "Share your manufacturer name, model, part number, or a photo of the equipment nameplate via our quote form or WhatsApp.",
    icon: Search,
  },
  {
    step: "02",
    title: "Verify Availability & Condition",
    description:
      "We confirm live stock near Alang Shipyard and state the exact condition grade (New, Unused Surplus, or Used) clearly in writing.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Pre-Dispatch Photos & Quote",
    description:
      "Review real unit & nameplate photographs, inspection findings, written warranty terms, and commercial export quotation before approving.",
    icon: Camera,
  },
  {
    step: "04",
    title: "24h Dispatch to Every Port",
    description:
      "In-stock spares dispatch within 24 hours in ESD/export-grade packing to every major port worldwide with our 30-day return policy.",
    icon: Plane,
  },
]

export function HowToOrder() {
  return (
    <section id="how-to-order" className="py-16 md:py-24 bg-muted/20 border-y border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent block mb-3">
            Simple Procurement Process
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-primary tracking-tight mb-4">
            How to Order Marine Spare Parts
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            Transparent part-number matching, written condition disclosures, and global export dispatch from Bhavnagar, near Alang, India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ORDER_STEPS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.step}
                className="bg-white border border-border hover:border-accent p-6 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 bg-primary text-white">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 bg-accent/10 text-accent flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-border text-[10px] font-bold uppercase tracking-widest text-accent">
                  Step {item.step} of 04
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="px-8 py-3.5 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors inline-flex items-center gap-2"
          >
            <span>Send Part Number / Nameplate</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={() => {
              trackConversion('whatsapp_click', { location: 'homepage_how_to_order' });
              window.open(
                'https://wa.me/919376502550?text=Hello%20Corona%20Marine%20Parts%2C%20I%20would%20like%20to%20request%20a%20spare%20part%20quote.',
                '_blank',
                'noopener,noreferrer'
              );
            }}
            className="px-8 py-3.5 bg-[#25D366] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1da851] transition-colors cursor-pointer"
          >
            WhatsApp Your Requirement
          </button>
        </div>
      </div>
    </section>
  )
}
