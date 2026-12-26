"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import api from "@/lib/api"
import { brandToSlug, formatBrandDisplayName } from "@/lib/utils"

export function BrandGrid({ initialBrands }: { initialBrands?: any[] }) {
  const [brands, setBrands] = useState<any[]>(initialBrands || [])
  const [loading, setLoading] = useState(!initialBrands)

  useEffect(() => {
    if (initialBrands && initialBrands.length > 0) return
    api
      .get("/brands")
      .then((res) => setBrands(res.data || []))
      .catch((error) => console.error("Error fetching brands:", error))
      .finally(() => setLoading(false))
  }, [initialBrands])

  if (loading || brands.length === 0) return null

  const validImageBrands = brands.filter((b) => b.logo)
  const marqueeBrands = validImageBrands.length > 0 ? validImageBrands : brands
  const duplicated = [...marqueeBrands, ...marqueeBrands]

  return (
    <section className="py-14 md:py-18 bg-white border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center mb-10">
        <h2 className="inline-block relative text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground pb-3">
          Brands We Deal In
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-accent rounded-full" />
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto mt-3 leading-relaxed">
          Corona Marine Parts is an independent marine spare parts supplier. Manufacturer names, logos, and part numbers are referenced strictly for identification and compatibility.
        </p>
      </div>

      {/* Infinite Logo Marquee */}
      <div className="relative flex overflow-hidden py-2">
        <div
          className="flex items-center gap-8 sm:gap-12 w-max animate-marquee"
          style={{ animationDuration: `${Math.max(marqueeBrands.length, 6) * 3.5}s` }}
        >
          {duplicated.map((brand, index) => {
            const isClone = index >= marqueeBrands.length
            const cleanName = formatBrandDisplayName(brand.name)
            return (
              <Link
                key={`${brand._id}-${index}`}
                href={`/brand/${brandToSlug(brand.name)}`}
                aria-hidden={isClone ? "true" : undefined}
                tabIndex={isClone ? -1 : undefined}
                className="shrink-0 w-36 sm:w-44 h-16 sm:h-20 rounded-xl border border-border/60 bg-background/50 hover:bg-white hover:border-accent/50 p-4 flex items-center justify-center opacity-75 hover:opacity-100 transition-all duration-300"
              >
                {brand.logo ? (
                  <img
                    src={brand.logo}
                    alt={isClone ? "" : `${cleanName} marine spare parts`}
                    loading="lazy"
                    className="max-w-full max-h-full object-contain"
                  />
                ) : (
                  <span className="text-xs font-extrabold uppercase tracking-wider text-primary/70 whitespace-nowrap">
                    {cleanName}
                  </span>
                )}
              </Link>
            )
          })}
        </div>

        <div className="absolute inset-y-0 left-0 w-24 sm:w-36 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 sm:w-36 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
      </div>

      {/* Crawlable Brand Pill Directory (Aarfa-marine signature) */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 mt-9">
        <div className="flex flex-wrap justify-center gap-2">
          {brands.map((b) => {
            const cleanName = formatBrandDisplayName(b.name)
            const slug = brandToSlug(b.name)
            return (
              <Link
                key={`pill-${b._id}`}
                href={`/brand/${slug}`}
                className="px-3.5 py-1.5 rounded-md border border-border bg-white text-xs font-semibold text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-colors"
              >
                {cleanName}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
