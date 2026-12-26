"use client"

import { HeadlineCurve } from "@/components/common/headline-curve"

const PILLARS = [
  {
    number: "01",
    title: "Transparent Condition Grades",
    body: "Every quotation clearly confirms New, Unused Surplus, or Used condition with unedited pre-dispatch photos of the actual unit.",
  },
  {
    number: "02",
    title: "Alang Shipyard Sourcing",
    body: "Direct warehouse operations in Bhavnagar beside Alang give ship owners fast access to discontinued and hard-to-find automation spares.",
  },
  {
    number: "03",
    title: "Nameplate & Revision Matching",
    body: "We verify maker, model, exact part number, suffix, and hardware revision against your existing unit before shipment release.",
  },
  {
    number: "04",
    title: "30-Day Return & Global Dispatch",
    body: "Stocked items ship within 24 hours in anti-static ESD export packing to every major port worldwide with our 30-day return policy.",
  },
]

export function WhyChoose() {
  return (
    <section id="why-choose" className="bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[540px]">
        {/* Left Content Column */}
        <div className="bg-background px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 md:py-20 flex flex-col justify-center">
          <div className="max-w-xl md:ml-auto">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[2px] bg-primary rounded-full" />
              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
                Why Choose Corona Marine
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary leading-[1.18] tracking-tight mb-4">
              Your trusted marine partner
              <br />
              <span className="relative inline-block text-primary-light pb-3">
                in reliability and speed
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 rotate-[1.5deg] w-28 opacity-90 pointer-events-none">
                  <HeadlineCurve className="w-full h-3" />
                </span>
              </span>
            </h2>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-8">
              When vessel downtime is not an option, accurate part-number verification, honest condition reporting, and rapid export logistics make all the difference.
            </p>

            <div className="space-y-6">
              {PILLARS.map((item) => (
                <div key={item.number} className="flex items-start gap-4">
                  <span className="text-sm font-extrabold text-accent min-w-[24px] pt-0.5">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold text-primary mb-1">
                      {item.title}
                    </h3>
                    <div className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Full-Bleed Image Column (swap /global-fleet-new.png later anytime) */}
        <div
          className="relative min-h-[300px] sm:min-h-[380px] md:min-h-full bg-primary bg-cover bg-center"
          style={{ backgroundImage: "url(/global-fleet-new.png)" }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(160deg, rgba(7,24,43,0.78) 0%, rgba(14,42,71,0.34) 100%)",
            }}
          />
        </div>
      </div>
    </section>
  )
}
