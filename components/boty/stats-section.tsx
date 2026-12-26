"use client"

const FACTS = [
  { numeric: "30", suffix: "+", line1: "Product Categories", line2: "Across Marine Systems" },
  { numeric: "25", suffix: "+", line1: "Countries & Ports", line2: "Served Worldwide" },
  { numeric: "24", suffix: "hr", line1: "Rapid Dispatch for", line2: "In-Stock Marine Spares" },
]

export function StatsSection() {
  return (
    <section className="relative bg-primary-dark text-white py-14 md:py-16 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 items-center">
          {FACTS.map((fact, idx) => (
            <div
              key={fact.line1}
              className={`text-center px-4 ${
                idx < FACTS.length - 1 ? "md:border-r md:border-white/15" : ""
              }`}
            >
              <div className="text-5xl md:text-[4.25rem] font-extrabold leading-none text-white mb-2">
                {fact.numeric}
                <sup className="text-2xl md:text-3xl font-extrabold text-accent ml-1">
                  {fact.suffix}
                </sup>
              </div>
              <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-white/75 leading-snug">
                {fact.line1}
                <br />
                {fact.line2}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
