"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import api from "@/lib/api"
import { MarineLoader } from "@/components/common/marine-loader"
import { PageHero } from "@/components/common/page-hero"
import Breadcrumbs from "@/components/seo/breadcrumbs"
import { brandToSlug, formatBrandDisplayName } from "@/lib/utils"
import { ALL_CURATED_BRAND_SUMMARIES } from "@/lib/brand-seo"

const FEATURED_OEMS = [
  { name: "Hyundai", slug: "hyundai" },
  { name: "Norcontrol", slug: "norcontrol" },
  { name: "Wartsila", slug: "wartsila" },
  { name: "Honeywell", slug: "honeywell" },
  { name: "Rosemount", slug: "rosemount" },
  { name: "Camille Bauer", slug: "camille-bauer" },
  { name: "Rolls-Royce", slug: "rolls-royce" },
  { name: "Musasino", slug: "musasino" },
  { name: "Omron", slug: "omron" },
  { name: "SELCO", slug: "selco" },
  { name: "Panasia", slug: "panasia" },
  { name: "SF-Control", slug: "sfcontrol" },
  { name: "Nagano Keiki", slug: "nagano-keiki" },
  { name: "Komeco", slug: "komeco" },
  { name: "STX Engine", slug: "stx-engine" },
  { name: "Schaller Automation", slug: "schaller-automation" },
]

export default function BrandsContent({ initialBrands }: { initialBrands?: any[] }) {
  const [brands, setBrands] = useState<any[]>(initialBrands || [])
  const [loading, setLoading] = useState(initialBrands === undefined)

  useEffect(() => {
    if (initialBrands !== undefined) return
    api
      .get("/brands")
      .then((res) => setBrands(res.data || []))
      .catch((error) => console.error("Error fetching brands:", error))
      .finally(() => setLoading(false))
  }, [initialBrands])

  if (loading) return <MarineLoader />

  return (
    <main className="min-h-screen bg-background pb-20">
      <PageHero
        title="Marine Electronics Brands"
        subtitle="Genuine used, unused surplus, and new OEM automation, fire detection, and ship machinery spares across leading global manufacturers."
        image="/pexels-pixabay-163726.jpg"
        compact
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-8 md:pt-10 space-y-12">
        <Breadcrumbs items={[{ label: "Brands", href: "/brands" }]} />

        {/* Intro + Quick OEM Chips */}
        <section id="marine-automation" className="bg-white rounded-2xl border border-border p-6 md:p-8 marine-shadow space-y-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent block mb-1.5">
              Automation OEMs in Stock
            </span>
            <h2 className="text-2xl font-extrabold text-primary mb-2">
              Marine Automation &amp; Equipment Manufacturers
            </h2>
            <p className="text-sm text-muted-foreground max-w-3xl leading-relaxed">
              Browse stocked automation controllers, sensors, PCBs, and alarm displays by maker, or explore our{" "}
              <Link href="/products/marine-automation" className="text-primary font-bold underline hover:text-accent">
                Marine Automation Spare Parts
              </Link>{" "}
              hub.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {FEATURED_OEMS.map((item) => (
              <Link
                key={item.slug}
                href={`/brand/${item.slug}`}
                className="px-3.5 py-2 rounded-lg bg-background border border-border text-xs font-bold text-primary hover:border-primary hover:bg-primary hover:text-white transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Brand Logo Cards Grid (Aarfa-marine signature) */}
        <section>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {brands.map((brand) => {
              const cleanName = formatBrandDisplayName(brand.name)
              const cleanSlug = brandToSlug(brand.name)
              return (
                <Link
                  key={brand._id}
                  href={`/brand/${cleanSlug}`}
                  className="group flex flex-col bg-white rounded-xl border border-border hover:border-primary hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(14,42,71,0.1)] transition-all duration-300 overflow-hidden"
                >
                  <div className="h-28 flex items-center justify-center p-5 bg-white">
                    {brand.logo ? (
                      <img
                        src={brand.logo}
                        alt={`${cleanName} marine spare parts`}
                        loading="lazy"
                        className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <span className="text-sm font-extrabold text-primary text-center">
                        {cleanName}
                      </span>
                    )}
                  </div>
                  <div className="border-t border-border py-3 px-3 text-center bg-background/50">
                    <h3 className="text-sm font-bold text-primary truncate">{cleanName}</h3>
                    <span className="text-xs font-semibold text-primary-light group-hover:text-accent transition-colors">
                      View Spares →
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* Complete Manufacturer Directory */}
        <section className="pt-10 border-t border-border">
          <h2 className="text-xl font-extrabold text-primary mb-2">
            All Stocked &amp; Sourceable Marine Manufacturers
          </h2>
          <p className="text-sm text-muted-foreground mb-6 max-w-3xl">
            Browse dedicated spare parts pages by manufacturer, including product families, nameplate identification tips, and current matched stock from Alang, Gujarat.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {ALL_CURATED_BRAND_SUMMARIES.map((b) => (
              <Link
                key={b.slug}
                href={`/brand/${b.slug}`}
                className="p-4 rounded-xl bg-white border border-border hover:border-accent hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <span className="text-xs font-extrabold text-primary">{b.name}</span>
                <span className="text-[11px] text-muted-foreground mt-1 line-clamp-1">
                  {b.titleFocus}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
