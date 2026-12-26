"use client"

import Link from "next/link"
import { Search, ShieldCheck, Camera, Plane, ArrowRight, MessageCircle } from "lucide-react"
import { trackConversion } from "@/lib/analytics"
import { HeadlineCurve } from "@/components/common/headline-curve"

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
      "Review real unit and nameplate photographs, inspection findings, written warranty terms, and commercial export quotation before approving.",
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
    <section id="how-to-order" className="py-14 md:py-20 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary-light block mb-2.5">
            Simple Procurement Process
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary tracking-tight mb-4">
            How to Order Marine{" "}
            <span className="relative inline-block pb-3">
              Spare Parts
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 rotate-[-1.5deg] w-28 opacity-90 pointer-events-none">
                <HeadlineCurve className="w-full h-3" />
              </span>
            </span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Transparent part-number matching, written condition disclosures, and global export dispatch from Bhavnagar, near Alang, India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ORDER_STEPS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.step}
                className="group bg-white rounded-xl border border-border hover:border-primary/40 p-6 marine-shadow hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-primary text-white">
                      {item.step}
                    </span>
                    <div className="w-11 h-11 rounded-full bg-accent/15 text-accent group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-primary mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-border text-xs font-bold text-accent">
                  Step {item.step} of 04
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-primary hover:bg-primary-light text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md hover:-translate-y-0.5 transition-all"
          >
            <span>Send Part Number / Nameplate</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={() => {
              trackConversion("whatsapp_click", { location: "homepage_how_to_order" })
              window.open(
                "https://wa.me/919376502550?text=Hello%20Corona%20Marine%20Parts%2C%20I%20would%20like%20to%20request%20a%20spare%20part%20quote.",
                "_blank",
                "noopener,noreferrer"
              )
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#25D366] hover:bg-[#1da851] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Your Requirement</span>
          </button>
        </div>
      </div>
    </section>
  )
}
