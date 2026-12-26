"use client"

import Link from "next/link"
import Image from "next/image"
import { Shield, Award, Users, Globe } from "lucide-react"
import { PageHero } from "@/components/common/page-hero"
import { HeadlineCurve } from "@/components/common/headline-curve"
import { WhyChoose } from "@/components/boty/why-choose"
import { StatsSection } from "@/components/boty/stats-section"

const VALUES = [
  {
    icon: Shield,
    title: "Quality Assurance",
    description:
      "Every unit is checked for nameplate accuracy, connectors, PCB condition, and power-on checks where applicable before dispatch.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description:
      "Honest condition reporting and fast communication so superintendents and ETOs can approve spares confidently.",
  },
  {
    icon: Award,
    title: "Transparent Grading",
    description:
      "Clear New, Unused Surplus, and Used condition labels stated in writing with real unedited unit photographs.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "Export-ready ESD packing and 24-hour dispatch for stocked spares to major Indian and international maritime hubs.",
  },
]

export default function AboutContent() {
  return (
    <div className="bg-background">
      <PageHero
        title="About Corona Marine Parts"
        subtitle="Sourcing, inspecting, and exporting marine automation modules, ship electronics, and machinery spares from Bhavnagar, near Alang Shipyard."
        image="/about-hero.png"
      />

      {/* Section 1: Who We Are */}
      <section id="who-we-are" className="py-14 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="relative h-[300px] sm:h-[380px] md:h-[440px] rounded-2xl overflow-hidden shadow-[0_20px_45px_rgba(14,42,71,0.12)] border border-border">
              <Image
                src="/spare-parts.png"
                alt="Corona Marine Parts Warehouse in Bhavnagar near Alang Shipyard"
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top right, rgba(14,42,71,0.52) 0%, rgba(26,66,110,0.12) 100%)",
                }}
              />
            </div>

            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent block mb-2.5">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary mb-5 tracking-tight">
                We Are{" "}
                <span className="relative inline-block pb-3">
                  Corona Marine
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 rotate-[1.5deg] w-28 opacity-90 pointer-events-none">
                    <HeadlineCurve className="w-full h-3" />
                  </span>
                </span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                Founded in 2023 in Bhavnagar, Gujarat (near Alang Shipyard), Corona Marine Parts supplies new, unused surplus, and used marine automation equipment, ship electronics, PLC/I/O boards, fire alarm panels, and engine machinery spares to shipowners, managers, and repair yards worldwide.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-7">
                Backed by our 30-day return policy and 24-hour dispatch for stocked spares, we pack and export to every major Indian and international port—confirming exact unit condition, pre-dispatch photographs, and compatibility before shipping.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="px-7 py-3 rounded-lg bg-primary hover:bg-primary-light text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md transition-colors"
                >
                  Request a Quote
                </Link>
                <Link
                  href="/warranty-and-testing"
                  className="px-7 py-3 rounded-lg border-2 border-primary text-primary hover:bg-primary hover:text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  Testing &amp; Warranty
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Our Story & Mission (Dark Navy Band — Aarfa-marine signature) */}
      <section id="our-story" className="py-14 md:py-20 bg-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="md:order-2 relative h-[300px] sm:h-[380px] md:h-[420px] rounded-2xl overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.35)] border border-white/10">
              <Image
                src="/engine-maintenance-new.png"
                alt="Marine automation inspection and vessel support"
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="md:order-1">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent-soft block mb-2.5">
                Since 2023 &middot; Bhavnagar, India
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-5 tracking-tight">
                Built Beside Alang Shipyard
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-4">
                Operating directly from Bhavnagar—home to the world-famous Alang Shipbreaking Yard—gives Corona Marine Parts direct access to hard-to-find and discontinued marine automation hardware from decommissioned commercial vessels.
              </p>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-7">
                Each unit is physically inspected and verified against manufacturer part numbers, revisions, and nameplates prior to anti-static ESD export packing.
              </p>

              <div className="border-l-4 border-accent pl-5 py-1 bg-white/[0.04] rounded-r-xl pr-5">
                <h3 className="text-lg font-bold text-white mb-1">Our Mission</h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  To be a dependable marine spares partner by supplying genuine verified parts, dispatching stocked items within 24 hours, backing every order with a 30-day return policy, and maintaining honest, transparent pricing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Core Values */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent block mb-2">
              Core Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
              What Guides Every Order
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((value) => {
              const Icon = value.icon
              return (
                <div
                  key={value.title}
                  className="group p-6 rounded-xl bg-background border border-border hover:border-primary hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white flex items-center justify-center mb-5 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <StatsSection />
      <WhyChoose />
    </div>
  )
}
