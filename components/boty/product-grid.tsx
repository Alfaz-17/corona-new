"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, LayoutGrid, GalleryHorizontalEnd } from "lucide-react"
import api from "@/lib/api"
import { ProductCard } from "@/components/product-card"
import { HeadlineCurve } from "@/components/common/headline-curve"

export function ProductGrid({ initialProducts }: { initialProducts?: any[] }) {
  const [products, setProducts] = useState<any[]>(initialProducts || [])
  const [loading, setLoading] = useState(!initialProducts)
  const [viewMode, setViewMode] = useState<"marquee" | "grid">("marquee")

  useEffect(() => {
    if (initialProducts && initialProducts.length > 0) return
    const fetchData = async () => {
      try {
        const prodRes = await api.get("/products?featured=true")
        let featuredProducts = prodRes.data || []
        if (featuredProducts.length === 0) {
          const fallbackRes = await api.get("/products")
          featuredProducts = fallbackRes.data || []
        }
        setProducts(featuredProducts)
      } catch (err) {
        console.error("Error fetching homepage products:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [initialProducts])

  const displayProducts = products.slice(0, 8)

  return (
    <section id="featured-products" className="py-14 md:py-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header Row with Marquee / Grid View Toggle (Aarfa-marine signature) */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10 md:mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-accent rounded-full" />
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-light">
                Featured Inventory
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary leading-[1.15] tracking-tight">
              <span className="relative inline-block pb-3">
                Equipment
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 -rotate-[2deg] w-24 md:w-28 opacity-90 pointer-events-none">
                  <HeadlineCurve className="w-full h-3" />
                </span>
              </span>{" "}
              For Every
              <br />
              <span className="text-primary-light">Maritime Need</span>
            </h2>
          </div>

          <div className="flex items-center gap-1.5 bg-white border border-border rounded-lg p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode("marquee")}
              title="Marquee View"
              aria-label="Marquee View"
              className={`p-2 rounded-md transition-colors cursor-pointer ${
                viewMode === "marquee"
                  ? "bg-primary text-white"
                  : "text-muted-foreground hover:text-primary hover:bg-muted"
              }`}
            >
              <GalleryHorizontalEnd className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              title="Grid View"
              aria-label="Grid View"
              className={`p-2 rounded-md transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-primary text-white"
                  : "text-muted-foreground hover:text-primary hover:bg-muted"
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {loading && displayProducts.length === 0 ? (
        <div className="py-16 text-center">
          <div className="w-10 h-10 border-4 border-primary/15 border-t-accent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Loading Marine Inventory...
          </p>
        </div>
      ) : displayProducts.length > 0 ? (
        viewMode === "grid" ? (
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
              {displayProducts.map((product) => (
                <ProductCard key={product._id} product={product} tone="light" />
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full overflow-hidden py-4">
            <div
              className="flex gap-4 sm:gap-6 pr-4 sm:pr-6 w-max animate-marquee"
              style={{ animationDuration: `${Math.max(displayProducts.length, 4) * 5.5}s` }}
            >
              {displayProducts.map((product) => (
                <div
                  key={product._id}
                  className="w-[74vw] sm:w-[270px] md:w-[320px] shrink-0"
                >
                  <ProductCard product={product} tone="light" />
                </div>
              ))}
              {/* Seamless loop clone hidden from screen readers & crawlers */}
              <div aria-hidden="true" className="flex gap-4 sm:gap-6">
                {displayProducts.map((product) => (
                  <div
                    key={`${product._id}-clone`}
                    className="w-[74vw] sm:w-[270px] md:w-[320px] shrink-0"
                  >
                    <ProductCard product={product} tone="light" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      ) : (
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center py-12">
          <p className="text-muted-foreground font-medium">
            Currently no featured products available. Please check back later or send your part number.
          </p>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mt-10 md:mt-14 text-center">
        <Link
          href="/products"
          className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-md bg-primary hover:bg-primary-light text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[0_10px_25px_rgba(14,42,71,0.18)] hover:-translate-y-0.5 transition-all"
        >
          <span>View Full Collection</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
