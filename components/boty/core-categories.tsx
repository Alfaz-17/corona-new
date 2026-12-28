"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  GalleryHorizontalEnd,
  Layers,
  LayoutGrid,
} from "lucide-react"
import { HeadlineCurve } from "@/components/common/headline-curve"
import { getCategorySlug } from "@/lib/utils"

interface CategoryItem {
  _id: string
  name: string
  slug?: string
  image?: string
  description?: string
  metaDescription?: string
}

const SPECIALIST_LINKS = [
  { label: "Engine Room Automation Solutions", href: "/engine-room-automation-solutions" },
  { label: "Engine Room Automation System", href: "/products/engine-room-automation-system" },
  { label: "Marine Fire Alarm Panel", href: "/marine-fire-alarm-panel" },
  { label: "Marine Fire Alarm System", href: "/products/marine-fire-alarm-system" },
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

function CategorySlideCard({ category }: { category: CategoryItem }) {
  const slug = getCategorySlug(category)
  const [imgError, setImgError] = useState(false)
  const hasUploadedImage = Boolean(category.image && category.image.trim() && !imgError)
  const subtitle =
    category.description?.trim() ||
    category.metaDescription?.trim() ||
    `Explore ${category.name.toLowerCase()} spares sourced from Alang, India.`

  return (
    <Link
      href={`/products/${slug}`}
      className="group relative flex flex-col justify-end rounded-2xl overflow-hidden h-[250px] sm:h-[290px] md:h-[310px] bg-primary-dark border border-border/40 shadow-[0_10px_30px_rgba(14,42,71,0.08)] hover:shadow-[0_18px_45px_rgba(7,24,43,0.2)] transition-all duration-500 hover:-translate-y-1"
    >
      {hasUploadedImage ? (
        <img
          src={category.image!}
          alt={`${category.name} marine spare parts`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-start justify-end p-5"
          style={{
            background:
              "linear-gradient(145deg, #1A426E 0%, #0E2A47 50%, #07182B 100%)",
          }}
        >
          <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
            <Layers className="w-6 h-6 text-accent-soft" />
          </div>
        </div>
      )}

      {/* Navy Bottom Gradient for Crisp Text Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-opacity duration-500 opacity-90 group-hover:opacity-95"
        style={{
          background:
            "linear-gradient(to top, rgba(7,24,43,0.94) 0%, rgba(14,42,71,0.52) 48%, rgba(7,24,43,0.12) 100%)",
        }}
      />

      <div className="relative z-10 p-5 sm:p-6 w-full">
        <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug line-clamp-2 mb-1.5">
          {category.name}
        </h3>
        <p className="text-xs sm:text-[13px] text-white/75 line-clamp-2 leading-relaxed mb-3">
          {subtitle}
        </p>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent group-hover:text-accent-soft transition-colors">
          <span>Explore Parts</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

export function CoreCategories({
  initialCategories = [],
}: {
  initialCategories?: CategoryItem[]
}) {
  const [viewMode, setViewMode] = useState<"slider" | "grid">("slider")
  const sliderRef = useRef<HTMLDivElement>(null)

  const categories = initialCategories

  const scrollSlider = (direction: "prev" | "next") => {
    const el = sliderRef.current
    if (!el) return
    const scrollAmount = Math.max(280, Math.round(el.clientWidth * 0.78))
    el.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    })
  }

  return (
    <section id="main-categories" className="py-14 md:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading Row + Slider/Grid Toggle + Arrows */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8 md:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-6 h-[2px] bg-accent rounded-full" />
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-light">
                Equipment Categories
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary tracking-tight leading-[1.15]">
              Explore Our{" "}
              <span className="relative inline-block pb-3">
                Categories
                <span className="absolute bottom-0 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 rotate-[2deg] w-24 md:w-32 opacity-90 pointer-events-none">
                  <HeadlineCurve className="w-full h-3" />
                </span>
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            {viewMode === "slider" && categories.length > 1 && (
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollSlider("prev")}
                  aria-label="Previous categories"
                  className="w-10 h-10 rounded-full border border-border bg-white text-primary hover:bg-primary hover:text-white hover:border-primary flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollSlider("next")}
                  aria-label="Next categories"
                  className="w-10 h-10 rounded-full border border-border bg-white text-primary hover:bg-primary hover:text-white hover:border-primary flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            <div className="flex items-center gap-1 bg-background border border-border rounded-lg p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setViewMode("slider")}
                title="Slider View"
                aria-label="Slider View"
                className={`p-2 rounded-md transition-colors cursor-pointer ${
                  viewMode === "slider"
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:text-primary hover:bg-white"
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
                    : "text-muted-foreground hover:text-primary hover:bg-white"
                }`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Categories: Slider or Grid */}
        {categories.length > 0 ? (
          viewMode === "slider" ? (
            <div className="relative">
              <div
                ref={sliderRef}
                className="flex gap-4 sm:gap-5 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth no-scrollbar"
              >
                {categories.map((cat) => (
                  <div
                    key={cat._id}
                    className="w-[78vw] min-[480px]:w-[46vw] md:w-[31%] lg:w-[23.8%] shrink-0 snap-start"
                  >
                    <CategorySlideCard category={cat} />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 min-[440px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {categories.map((cat) => (
                <CategorySlideCard key={cat._id} category={cat} />
              ))}
            </div>
          )
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-background/60 p-10 text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Categories will appear here as soon as they are added in the admin panel.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-colors"
            >
              Browse All Products
            </Link>
          </div>
        )}

        {/* Specialist System Links Row */}
        <div className="mt-8 pt-6 border-t border-border/70 flex flex-wrap items-center justify-center gap-2">
          {SPECIALIST_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 rounded-full border border-border bg-background text-xs font-semibold text-primary hover:border-accent hover:text-accent hover:bg-white transition-all"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
