"use client"

import { useState, useEffect, useMemo, useRef } from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import Link from "next/link"
import { Search, SlidersHorizontal, X, Layers, Cpu } from "lucide-react"
import api from "@/lib/api"
import { MarineLoader } from "@/components/common/marine-loader"
import { PageHero } from "@/components/common/page-hero"
import { ProductCard } from "@/components/product-card"
import { getCategorySeoProfile, matchesCategoryPatterns } from "@/lib/category-seo"
import { getCategorySlug } from "@/lib/utils"
import { trackConversion } from "@/lib/analytics"

const SYSTEM_HUBS = [
  { href: "/engine-room-automation-solutions", label: "Engine Room Automation Solutions" },
  { href: "/products/engine-room-automation-system", label: "Engine Room Automation System" },
  { href: "/marine-fire-alarm-panel", label: "Marine Fire Alarm Panel" },
  { href: "/products/marine-fire-alarm-system", label: "Marine Fire Alarm System" },
  { href: "/products/plc-and-io-modules", label: "PLC & I/O Modules" },
  { href: "/products/marine-automation-control-modules", label: "Control Modules" },
  { href: "/products/marine-automation-sensors", label: "Sensors & Transmitters" },
  { href: "/products/pcb-cards", label: "Marine PCB Cards" },
  { href: "/products/odme-oil-discharge-monitoring", label: "ODME & 15ppm Bilge Alarms" },
  { href: "/products/fire-detection-spares", label: "Fire Detection Panels" },
  { href: "/products/automatic-voltage-regulators", label: "AVR Modules" },
  { href: "/products/oil-purifier-controls", label: "Oil Purifier Controls" },
  { href: "/products/steering-gear-panels", label: "Steering Gear & Rudder Panels" },
  { href: "/products/tank-gauging", label: "Tank Gauging & Water Ingress" },
]

export default function ProductsContent({
  initialProducts,
  initialCategories,
  initialPage = 1,
}: {
  initialProducts?: any[]
  initialCategories?: any[]
  initialPage?: number
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  const [products, setProducts] = useState<any[]>(initialProducts || [])
  const [categories, setCategories] = useState<any[]>(initialCategories || [])
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "")
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all")
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get("brand") || "")
  const [loading, setLoading] = useState(!initialProducts)
  const [showFilters, setShowFilters] = useState(false)
  const [currentPage, setCurrentPage] = useState(() => {
    const p = Number(searchParams.get("page"))
    return Number.isFinite(p) && p > 0 ? p : Math.max(1, initialPage)
  })
  const itemsPerPage = 24

  const buildPageHref = (pageNum: number) => {
    const params = new URLSearchParams(searchParams.toString())
    if (pageNum <= 1) {
      params.delete("page")
    } else {
      params.set("page", String(pageNum))
    }
    const qs = params.toString()
    return qs ? `${pathname}?${qs}` : pathname
  }

  useEffect(() => {
    const categoryFromUrl = searchParams.get("category") || "all"
    const queryFromUrl = searchParams.get("q") || ""
    const brandFromUrl = searchParams.get("brand") || ""
    const pageFromUrl = Math.max(1, Number(searchParams.get("page")) || 1)
    if (categoryFromUrl !== selectedCategory) {
      setSelectedCategory(categoryFromUrl)
      setCurrentPage(1)
    }
    if (queryFromUrl !== searchTerm) {
      setSearchTerm(queryFromUrl)
      setCurrentPage(1)
    }
    if (brandFromUrl !== selectedBrand) {
      setSelectedBrand(brandFromUrl)
      setCurrentPage(1)
    }
    if (pageFromUrl !== currentPage) {
      setCurrentPage(pageFromUrl)
    }
  }, [searchParams])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm])

  const lastTrackedSearchRef = useRef("")
  useEffect(() => {
    const trimmed = searchTerm.trim()
    if (trimmed.length < 3 || trimmed === lastTrackedSearchRef.current) return
    const timer = setTimeout(() => {
      const q = trimmed.toLowerCase()
      const matches = products.filter((p) => {
        const hay = [p.title, p.brandName, p.brand?.name, p.modelNumber, p.mpn, p.sku, p.primaryKeyword]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
        return hay.includes(q)
      }).length
      lastTrackedSearchRef.current = trimmed
      trackConversion("search", {
        search_term: trimmed,
        search_location: "products_catalog",
        results_count: matches,
      })
    }, 900)
    return () => clearTimeout(timer)
  }, [searchTerm, products])

  const handleCategoryChange = (slugOrId: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.delete("page")
    if (slugOrId === "all") {
      params.delete("category")
    } else {
      params.set("category", slugOrId)
    }
    const qs = params.toString()
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  useEffect(() => {
    if (initialProducts && initialCategories) return
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get("/products"),
          api.get("/categories"),
        ])
        setProducts(productsRes.data)
        setCategories(categoriesRes.data)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [initialProducts, initialCategories])

  const hasDirectCategoryProducts = useMemo(() => {
    if (selectedCategory === "all") return true
    const categoryObj = categories.find(
      (c) =>
        getCategorySlug(c) === selectedCategory ||
        c.slug === selectedCategory ||
        c._id === selectedCategory
    )
    const targetId = categoryObj ? categoryObj._id : selectedCategory
    return products.some((product) => {
      const productCatSlug =
        typeof product.category === "object" ? getCategorySlug(product.category) : ""
      return (
        product.category?._id === targetId ||
        product.category === targetId ||
        productCatSlug === selectedCategory ||
        product.category?.slug === selectedCategory ||
        product.category?.name?.toLowerCase() === selectedCategory.toLowerCase()
      )
    })
  }, [products, categories, selectedCategory])

  const filteredProducts = useMemo(() => {
    const term = searchTerm.toLowerCase()
    const selectedSeoProfile =
      selectedCategory !== "all" ? getCategorySeoProfile(selectedCategory) : null

    return products.filter((product) => {
      const matchesSearch =
        !term ||
        product.title?.toLowerCase().includes(term) ||
        product.summary?.toLowerCase().includes(term) ||
        product.description?.toLowerCase().includes(term) ||
        product.brandName?.toLowerCase().includes(term) ||
        product.modelNumber?.toLowerCase().includes(term) ||
        product.mpn?.toLowerCase().includes(term) ||
        product.sku?.toLowerCase().includes(term) ||
        product.primaryKeyword?.toLowerCase().includes(term) ||
        (Array.isArray(product.alternatePartNumbers) &&
          product.alternatePartNumbers.some((alt: string) => alt.toLowerCase().includes(term)))

      const matchesCategory =
        selectedCategory === "all" ||
        (() => {
          const categoryObj = categories.find(
            (c) =>
              getCategorySlug(c) === selectedCategory ||
              c.slug === selectedCategory ||
              c._id === selectedCategory
          )
          const targetId = categoryObj ? categoryObj._id : selectedCategory
          const productCatSlug =
            typeof product.category === "object" ? getCategorySlug(product.category) : ""

          const directMatch =
            product.category?._id === targetId ||
            product.category === targetId ||
            productCatSlug === selectedCategory ||
            product.category?.slug === selectedCategory ||
            product.category?.name?.toLowerCase() === selectedCategory.toLowerCase()

          if (directMatch) return true
          if (!hasDirectCategoryProducts && selectedSeoProfile?.matchPatterns) {
            const haystack = [
              product.slug,
              product.title,
              product.primaryKeyword,
              Array.isArray(product.keywords) ? product.keywords.join(" ") : "",
              product.modelNumber,
              product.sku,
              product.summary,
              product.description,
            ]
              .filter(Boolean)
              .join(" ")
            return matchesCategoryPatterns(haystack, selectedSeoProfile.matchPatterns)
          }
          return false
        })()

      const productBrand = (product.brandName || product.brand?.name || "").toLowerCase()
      const matchesBrand =
        !selectedBrand ||
        productBrand === selectedBrand.toLowerCase() ||
        product.brand?._id === selectedBrand

      return matchesSearch && matchesCategory && matchesBrand
    })
  }, [products, searchTerm, selectedCategory, selectedBrand, categories])

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredProducts.slice(start, start + itemsPerPage)
  }, [filteredProducts, currentPage])

  const categoryList =
    categories.length > 0
      ? categories
      : [
          { _id: "marine-automation", slug: "marine-automation", name: "Marine Automation" },
          { _id: "industrial-electronics", slug: "industrial-electronics", name: "Industrial Electronics" },
          { _id: "fire-and-safety", slug: "fire-and-safety", name: "Fire & Safety Electronics" },
          { _id: "engine-alarms", slug: "engine-alarms", name: "Engine Alarm Systems" },
        ]

  const sidebarContent = (onClose?: () => void) => (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground mb-3">
          <Layers className="w-3.5 h-3.5 text-accent" />
          <span>Categories</span>
        </div>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              handleCategoryChange("all")
              onClose?.()
            }}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
              selectedCategory === "all"
                ? "bg-primary/10 text-primary border border-primary/25"
                : "text-foreground/80 hover:bg-muted border border-transparent"
            }`}
          >
            All Categories
          </button>
          {categoryList.map((cat) => {
            const catSlug = getCategorySlug(cat)
            const active =
              selectedCategory === catSlug ||
              selectedCategory === cat.slug ||
              selectedCategory === cat._id
            return (
              <div key={cat._id} className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    handleCategoryChange(catSlug)
                    onClose?.()
                  }}
                  className={`flex-1 text-left px-3.5 py-2.5 rounded-lg text-sm transition-all cursor-pointer ${
                    active
                      ? "bg-primary/10 text-primary font-bold border border-primary/25"
                      : "text-muted-foreground hover:text-primary hover:bg-muted font-medium border border-transparent"
                  }`}
                >
                  {cat.name}
                </button>
                <Link
                  href={`/products/${catSlug}`}
                  onClick={() => onClose?.()}
                  title={`Open ${cat.name} hub`}
                  className="sr-only"
                >
                  {cat.name}
                </Link>
              </div>
            )
          })}
        </div>
      </div>

      <div className="pt-5 border-t border-border">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground mb-3">
          <Cpu className="w-3.5 h-3.5 text-accent" />
          <span>By System / Function</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SYSTEM_HUBS.map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              onClick={() => onClose?.()}
              className="px-2.5 py-1.5 rounded-md border border-border bg-background text-xs font-medium text-primary hover:border-accent hover:text-accent transition-colors"
            >
              {hub.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )

  if (loading) return <MarineLoader />

  return (
    <main className="min-h-screen bg-background pb-20">
      <PageHero
        title="Ship, Vessel & Marine Automation Spare Parts"
        subtitle="Browse inspected new, unused surplus, and used ship spare parts, vessel spare parts, PLC/I/O modules, and marine machinery spares sourced near Alang Shipyard."
        image="/products-hero.png"
        compact
      />

      <div className="relative">
        {/* Subtle top radial accent glow */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-96 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(26,66,110,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
          <div className="flex gap-6 lg:gap-8">
            {/* Desktop Sticky Sidebar (Aarfa-marine signature) */}
            <aside className="hidden lg:block w-[270px] shrink-0">
              <div className="sticky top-32 bg-white rounded-xl border border-border p-5 marine-shadow max-h-[calc(100vh-145px)] overflow-y-auto">
                {sidebarContent()}
              </div>
            </aside>

            {/* Main Catalog Column */}
            <div className="flex-1 min-w-0">
              {/* Top Search + Mobile Filter Trigger */}
              <div className="flex items-center gap-3 mb-5">
                <button
                  type="button"
                  onClick={() => setShowFilters(true)}
                  aria-label="Open category filters"
                  className="lg:hidden w-12 h-12 shrink-0 rounded-lg bg-white border border-border flex items-center justify-center text-primary shadow-sm hover:border-primary transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-5 h-5" />
                </button>

                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-light" />
                  <input
                    type="text"
                    placeholder="Search by part number, brand, model, or product name..."
                    className="w-full pl-12 pr-4 py-3.5 rounded-lg bg-white border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none text-sm font-medium text-primary placeholder:text-muted-foreground shadow-sm transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              {/* Active Filter Chip */}
              {(selectedCategory !== "all" || selectedBrand) && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedCategory !== "all" && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold">
                      {selectedCategory.replace(/-/g, " ")}
                      <button
                        type="button"
                        onClick={() => handleCategoryChange("all")}
                        aria-label="Clear category filter"
                        className="cursor-pointer hover:text-accent"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )}
                  {selectedBrand && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/15 text-primary text-xs font-bold">
                      Brand: {selectedBrand}
                      <Link href="/products" className="hover:text-accent">
                        <X className="w-3.5 h-3.5" />
                      </Link>
                    </span>
                  )}
                </div>
              )}

              {/* Results Summary */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <p className="text-sm font-medium text-muted-foreground">
                  {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
                  {totalPages > 1 ? ` · Page ${currentPage} of ${totalPages}` : ""}
                </p>
                <Link
                  href="/stock-list"
                  className="text-xs font-bold text-primary hover:text-accent transition-colors"
                >
                  View Table Stock List →
                </Link>
              </div>

              {/* Product Grid */}
              {currentItems.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
                  {currentItems.map((product) => (
                    <ProductCard key={product._id} product={product} tone="light" />
                  ))}
                </div>
              ) : (
                <div className="py-16 px-6 text-center bg-white rounded-xl border border-dashed border-border">
                  <h2 className="text-lg font-bold text-primary mb-2">
                    No matching inventory found
                  </h2>
                  <p className="text-sm text-muted-foreground mb-5">
                    Send your part number or nameplate photo and we will check incoming Alang yard stock.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-block px-6 py-3 rounded-md bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-colors"
                  >
                    Request Sourcing Quote
                  </Link>
                </div>
              )}

              {/* Crawlable Pagination */}
              {totalPages > 1 && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                  {currentPage > 1 ? (
                    <Link
                      href={buildPageHref(currentPage - 1)}
                      onClick={() => setCurrentPage(currentPage - 1)}
                      className="px-4 py-2 rounded-lg bg-white border border-border text-xs font-bold text-primary hover:bg-primary/5 transition-colors"
                    >
                      Prev
                    </Link>
                  ) : (
                    <span className="px-4 py-2 rounded-lg bg-white border border-border text-xs font-bold text-muted-foreground opacity-40">
                      Prev
                    </span>
                  )}

                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {[...Array(totalPages)].map((_, i) => (
                      <Link
                        key={i}
                        href={buildPageHref(i + 1)}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                          currentPage === i + 1
                            ? "bg-primary text-white shadow-md"
                            : "bg-white border border-border text-primary hover:bg-primary/5"
                        }`}
                      >
                        {i + 1}
                      </Link>
                    ))}
                  </div>

                  {currentPage < totalPages ? (
                    <Link
                      href={buildPageHref(currentPage + 1)}
                      onClick={() => setCurrentPage(currentPage + 1)}
                      className="px-4 py-2 rounded-lg bg-white border border-border text-xs font-bold text-primary hover:bg-primary/5 transition-colors"
                    >
                      Next
                    </Link>
                  ) : (
                    <span className="px-4 py-2 rounded-lg bg-white border border-border text-xs font-bold text-muted-foreground opacity-40">
                      Next
                    </span>
                  )}
                </div>
              )}

              {/* Buying Guides Box (Aarfa-marine signature) */}
              <div className="mt-12 p-6 md:p-8 bg-white rounded-xl border border-border marine-shadow">
                <h2 className="text-lg font-extrabold text-primary mb-3">
                  Marine Equipment Buying &amp; Inspection Guides
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 max-w-3xl">
                  When sourcing replacement marine electronics, vessel spare parts, or marine machinery spares, exact part number and revision matching are critical. Supplying inspected new, unused surplus, and used equipment from Bhavnagar near Alang helps ship owners keep legacy systems in service.
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                  <Link href="/engine-room-automation-solutions" className="text-primary hover:text-accent">
                    Engine Room Automation Solutions →
                  </Link>
                  <Link href="/products/engine-room-automation-system" className="text-primary hover:text-accent">
                    Engine Room Automation System Spares →
                  </Link>
                  <Link href="/marine-fire-alarm-panel" className="text-primary hover:text-accent">
                    Marine Fire Alarm Panel Hub →
                  </Link>
                  <Link href="/blog/engine-room-automation-system-solutions-guide" className="text-primary hover:text-accent">
                    ECR Automation Systems Guide →
                  </Link>
                  <Link href="/blog/marine-fire-alarm-panels-smoke-detection-spares-guide" className="text-primary hover:text-accent">
                    Fire Alarm Panel Matching Guide →
                  </Link>
                  <Link href="/blog/how-to-identify-marine-automation-part-nameplate" className="text-primary hover:text-accent">
                    Nameplate Identification Guide →
                  </Link>
                  <Link href="/obsolete-marine-automation-parts" className="text-primary hover:text-accent">
                    Obsolete Spares Sourcing →
                  </Link>
                  <Link href="/warranty-and-testing" className="text-primary hover:text-accent">
                    Testing &amp; 30-Day Return Policy →
                  </Link>
                  <Link href="/shipping-and-export" className="text-primary hover:text-accent">
                    Shipping &amp; Export Guide →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-[1002] lg:hidden">
          <div
            className="absolute inset-0 bg-primary-dark/60 backdrop-blur-sm"
            onClick={() => setShowFilters(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-[86vw] max-w-xs bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h2 className="text-base font-extrabold text-primary">Filter Categories</h2>
              <button
                type="button"
                onClick={() => setShowFilters(false)}
                aria-label="Close filters"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted text-primary cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              {sidebarContent(() => setShowFilters(false))}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
