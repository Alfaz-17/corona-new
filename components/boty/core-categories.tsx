"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { HeadlineCurve } from "@/components/common/headline-curve"

const CORE_CATEGORIES = [
  {
    name: "Marine Automation & PLCs",
    slug: "marine-automation",
    image: "/marine-automation-new.png",
    description:
      "PLC/I/O racks, remote controller units, signal acquisition modules, and PCB cards for commercial vessels.",
  },
  {
    name: "Control Panels & Fire Safety",
    slug: "fire-and-safety",
    image: "/industrial-electronics-new.png",
    description:
      "Marine fire alarm panels, smoke detection racks, operator consoles, and bridge repeater units.",
  },
  {
    name: "Engine Alarms & Machinery Spares",
    slug: "engine-alarms",
    image: "/engine-room.png",
    description:
      "Engine RPM monitors, exhaust temperature panels, pressure switches, sensors, and auxiliary spares.",
  },
]

const SPECIALIST_LINKS = [
  { label: "PLC & I/O Modules", href: "/products/plc-and-io-modules" },
  { label: "Control Modules", href: "/products/marine-automation-control-modules" },
  { label: "Sensors & Transmitters", href: "/products/marine-automation-sensors" },
  { label: "Marine PCB Cards", href: "/products/pcb-cards" },
  { label: "Control Panels", href: "/products/marine-control-panels" },
  { label: "Fire Detection Spares", href: "/products/fire-detection-spares" },
  { label: "ODME & 15ppm Bilge Alarms", href: "/products/odme-oil-discharge-monitoring" },
  { label: "AVR Modules", href: "/products/automatic-voltage-regulators" },
  { label: "Obsolete Spares", href: "/obsolete-marine-automation-parts" },
]

function CategoryCard({
  category,
  isLarge = false,
}: {
  category: (typeof CORE_CATEGORIES)[number]
  isLarge?: boolean
}) {
  return (
    <Link
      href={`/products/${category.slug}`}
      className={`group relative flex items-end rounded-2xl overflow-hidden shadow-[0_10px_40px_rgba(14,42,71,0.09)] hover:shadow-[0_18px_50px_rgba(7,24,43,0.18)] transition-all duration-500 ${
        isLarge
          ? "h-[340px] sm:h-[400px] md:h-full md:min-h-[520px]"
          : "h-[260px] sm:h-[300px] md:h-full md:min-h-[248px]"
      }`}
    >
      {/* Background image (easily swappable later) */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
        style={{ backgroundImage: `url(${category.image})` }}
      />

      {/* Deep Navy Bottom Gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-500 opacity-90 group-hover:opacity-95"
        style={{
          background:
            "linear-gradient(to top, rgba(7,24,43,0.95) 0%, rgba(14,42,71,0.48) 45%, transparent 100%)",
        }}
      />

      <div className="relative z-10 p-6 sm:p-8 w-full">
        <h3
          className={`font-extrabold text-white mb-2 leading-tight ${
            isLarge ? "text-2xl md:text-[2.1rem]" : "text-xl md:text-2xl"
          }`}
        >
          {category.name}
        </h3>
        <p className="text-sm text-white/75 leading-relaxed mb-4 max-w-md">
          {category.description}
        </p>
        <div className="inline-flex items-center gap-1.5 text-sm font-bold text-accent opacity-100 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-400">
          <span>Explore Equipment</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  )
}

export function CoreCategories() {
  return (
    <section id="main-categories" className="py-14 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-14">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary-light block mb-2.5">
            Equipment Categories
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary tracking-tight">
            Explore Our Core{" "}
            <span className="relative inline-block pb-3 md:pb-4">
              Categories
              <span className="absolute bottom-0 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 rotate-[2deg] w-24 md:w-32 opacity-90 pointer-events-none">
                <HeadlineCurve className="w-full h-3" />
              </span>
            </span>
          </h2>
        </div>

        {/* Signature Asymmetric Bento Grid: 1 Large Left + 2 Stacked Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          <CategoryCard category={CORE_CATEGORIES[0]} isLarge />
          <div className="grid grid-cols-1 gap-5 md:gap-6">
            <CategoryCard category={CORE_CATEGORIES[1]} />
            <CategoryCard category={CORE_CATEGORIES[2]} />
          </div>
        </div>

        {/* Crawlable Specialist Category Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {SPECIALIST_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2 rounded-full border border-border bg-background text-xs font-semibold text-primary hover:border-accent hover:text-accent hover:bg-white transition-all"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
