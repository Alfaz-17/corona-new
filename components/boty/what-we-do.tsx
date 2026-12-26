"use client"

import Image from "next/image"
import { Package, ShieldCheck, Globe } from "lucide-react"
import { HeadlineCurve } from "@/components/common/headline-curve"

const SOLUTIONS = [
  {
    icon: Package,
    title: "Supply of Marine Automation & Ship Spares",
    description:
      "We supply new, unused surplus, and used marine automation modules, PLC/I/O cards, fire detection panels, sensors, and engine machinery spares sourced near Alang Shipyard.",
  },
  {
    icon: ShieldCheck,
    title: "Pre-Dispatch Inspection & Nameplate Matching",
    description:
      "Every unit is checked for maker, exact part number, revision suffix, connectors, and PCB condition—with power-on/bench checks where applicable and real pre-dispatch photos.",
  },
  {
    icon: Globe,
    title: "24-Hour Export & Worldwide Port Delivery",
    description:
      "Stocked spares pack in anti-static ESD export crates and dispatch within 24 hours via DHL, FedEx, air, or sea freight to every major marine port worldwide.",
  },
]

export function WhatWeDo() {
  return (
    <section className="relative py-14 md:py-20 bg-primary-dark overflow-hidden">
      {/* Subtle Ambient Radial Glows (Corona Navy + Gold) */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-1/2 h-1/2 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(26,66,110,0.35) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 w-1/2 h-1/2 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(201,162,77,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-10 items-stretch">
          {/* Left Tall Image */}
          <div className="md:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)] border border-white/10 h-[280px] md:h-full md:min-h-[420px]">
              <Image
                src="/spare-parts.png"
                alt="Marine automation spare parts inspection and warehouse inventory"
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(7,24,43,0.78) 0%, transparent 55%)",
                }}
              />
            </div>
          </div>

          {/* Right Heading + 3 Glassmorphic Horizontal Cards */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <div className="text-center md:text-left mb-7">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent-soft block mb-2">
                What We Do
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-[2.5rem] font-extrabold text-white tracking-tight leading-tight">
                Our Three Core{" "}
                <span className="relative inline-block pb-3">
                  Solutions
                  <span className="absolute bottom-0 left-0 w-full opacity-90 pointer-events-none">
                    <HeadlineCurve className="w-full h-3" />
                  </span>
                </span>
              </h2>
            </div>

            <div className="space-y-4">
              {SOLUTIONS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="group relative overflow-hidden rounded-xl bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-lg border border-white/10 hover:border-white/20 p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
                  >
                    {/* Gold Left Accent Bar on Hover */}
                    <div className="absolute top-0 left-0 bottom-0 w-1 bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Circular Icon Badge */}
                    <div className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/[0.05] border border-white/15 group-hover:bg-primary group-hover:border-accent flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="w-6 h-6 text-accent-soft group-hover:text-accent transition-colors" />
                    </div>

                    <div>
                      <h3 className="text-base md:text-lg font-bold text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
