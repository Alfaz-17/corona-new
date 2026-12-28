"use client"

import Link from "next/link"
import { Package, Cpu, Gauge, Globe, CheckCircle2, ArrowRight } from "lucide-react"
import { PageHero } from "@/components/common/page-hero"
import { HeadlineCurve } from "@/components/common/headline-curve"
import { StatsSection } from "@/components/boty/stats-section"

const SERVICES = [
  {
    title: "Marine Spare Parts Sourcing",
    description:
      "Direct sourcing of used, unused surplus, and new marine spare parts from Alang Shipyard for main engines, auxiliary machinery, pumps, purifiers, and deck equipment.",
    icon: Package,
    features: [
      "Part-Number & Nameplate Matching",
      "Engine, Pump & Purifier Spares",
      "Transparent Condition Grading",
    ],
    image: "/spare-parts.png",
  },
  {
    title: "Automation & Electronics Spares",
    description:
      "Supply of PLC modules, remote I/O cards, alarm monitoring panels, power supplies, and sensors for vessel control rooms and bridge systems.",
    icon: Cpu,
    features: [
      "PLC & I/O Modules",
      "Alarm & Monitoring Cards",
      "Bridge & Navigation Electronics",
    ],
    image: "/marine-automation-new.png",
  },
  {
    title: "Pre-Dispatch Inspection & Testing",
    description:
      "Every unit undergoes physical inspection, terminal and PCB check, nameplate verification, and bench power-up checks where applicable before packing.",
    icon: Gauge,
    features: [
      "Pre-Dispatch Unit Photos",
      "Nameplate & Serial Verification",
      "30-Day Return Policy per Order",
    ],
    image: "/industrial-electronics-new.png",
  },
  {
    title: "Urgent Sourcing & Worldwide Export",
    description:
      "Sourcing support for discontinued or obsolete ship spares along with ESD export-grade packing, commercial documentation, and courier or freight dispatch.",
    icon: Globe,
    features: [
      "Obsolete Part Search",
      "DHL / FedEx Air Courier",
      "Commercial Export Paperwork",
    ],
    image: "/global-fleet-new.png",
  },
]

export default function ServicesContent() {
  return (
    <div className="bg-background">
      <PageHero
        eyebrow="Bhavnagar · Near Alang Shipyard"
        title="Marine Spare Parts Sourcing & Export"
        subtitle="Reliable sourcing, inspection, and 24-hour export dispatch for marine automation electronics and vessel machinery spares worldwide."
        image="/services-hero.png"
      />

      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
              Comprehensive Service{" "}
              <span className="relative inline-block pb-3">
                Coverage
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 -rotate-[2deg] w-28 opacity-90 pointer-events-none">
                  <HeadlineCurve className="w-full h-3" />
                </span>
              </span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-3 leading-relaxed">
              Send your maker, model, part number, and destination port to confirm availability and shipping lead time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SERVICES.map((service) => {
              const Icon = service.icon
              return (
                <div
                  key={service.title}
                  className="group rounded-2xl overflow-hidden bg-white border border-border hover:border-primary hover:bg-primary hover:-translate-y-1.5 marine-shadow hover:marine-shadow-hover transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden bg-primary-dark">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-primary-dark/65 to-transparent"
                    />
                    <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl bg-white/95 text-primary flex items-center justify-center shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col">
                    <h3 className="text-xl font-extrabold text-primary group-hover:text-white mb-2.5 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground group-hover:text-white/80 leading-relaxed mb-5 transition-colors">
                      {service.description}
                    </p>

                    <ul className="space-y-2.5 mb-6 flex-1">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2.5 text-xs font-bold text-primary/85 group-hover:text-white/90 transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-between pt-4 border-t border-border group-hover:border-white/15 text-xs font-bold uppercase tracking-wider text-primary group-hover:text-accent-soft transition-colors"
                    >
                      <span>Request a Quote</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Bottom CTA Panel */}
          <div className="mt-14 rounded-2xl bg-primary-dark text-white p-8 sm:p-12 text-center shadow-xl relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(201,162,77,0.16) 0%, transparent 70%)",
              }}
            />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-4xl font-extrabold mb-3 tracking-tight">
                Need a Part Number Checked?
              </h2>
              <p className="text-sm sm:text-base text-white/75 mb-7 leading-relaxed">
                Send the brand, model, or nameplate photo to our Bhavnagar team. We will confirm availability, unit condition, and export shipping options.
              </p>
              <div className="flex flex-wrap justify-center gap-3.5">
                <Link
                  href="/contact"
                  className="px-7 py-3.5 rounded-lg bg-accent hover:bg-accent-dark text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg transition-colors"
                >
                  Request Availability
                </Link>
                <Link
                  href="/engine-room-automation-solutions"
                  className="px-7 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  Engine Room Automation Solutions
                </Link>
                <Link
                  href="/marine-fire-alarm-panel"
                  className="px-7 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  Marine Fire Alarm Panels
                </Link>
                <Link
                  href="/products"
                  className="px-7 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  Browse Inventory
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsSection />
    </div>
  )
}
