"use client"

import React from "react"
import Link from "next/link"

const customerSectors = [
  {
    title: "Ship Owners & Fleet Managers",
    description: "Replacement automation modules, alarm cards, and bridge electronics for scheduled dry-dock and urgent voyage repairs.",
  },
  {
    title: "Marine Repair Yards & Workshops",
    description: "Part-number verified spares for vessel overhauls, retrofit projects, and legacy control cabinet maintenance.",
  },
  {
    title: "Offshore Vessels & Port Operators",
    description: "Inspected used and unused surplus industrial marine electronics shipped worldwide with export documentation.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-background border-t border-border/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-bold mb-3 block">
            Who We Serve
          </span>
          <h2 className="font-sans font-extrabold text-3xl md:text-5xl text-primary uppercase tracking-tighter">
            Marine Buyers Worldwide
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {customerSectors.map((sector) => (
            <div key={sector.title} className="p-8 bg-white border border-border">
              <h3 className="text-lg font-bold text-primary uppercase tracking-tight mb-3">
                {sector.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {sector.description}
              </p>
              <Link
                href="/contact"
                className="text-[10px] font-bold uppercase tracking-widest text-accent hover:text-primary transition-colors"
              >
                Request Availability →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
