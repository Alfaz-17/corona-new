"use client"

import { useState, useEffect, useMemo } from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Search, SlidersHorizontal, X } from "lucide-react"
import api from "@/lib/api"
import { MarineLoader } from "@/components/common/marine-loader"
import { motion, AnimatePresence } from "framer-motion"
import { ProductCard } from "@/components/product-card"
import { getCategorySlug } from "@/lib/utils"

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
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || "")
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || "all")
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || "")
  const [loading, setLoading] = useState(!initialProducts)
  const [showFilters, setShowFilters] = useState(false)
  const [currentPage, setCurrentPage] = useState(() => {
    const p = Number(searchParams.get('page'))
    return Number.isFinite(p) && p > 0 ? p : Math.max(1, initialPage)
  })
  const itemsPerPage = 24

  const buildPageHref = (pageNum: number) => {
    const params = new URLSearchParams(searchParams.toString())
    if (pageNum <= 1) {
      params.delete('page')
    } else {
      params.set('page', String(pageNum))
    }
    const qs = params.toString()
    return qs ? `${pathname}?${qs}` : pathname
  }

  // Sync state with URL search params
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category') || "all"
    const queryFromUrl = searchParams.get('q') || ""
    const brandFromUrl = searchParams.get('brand') || ""
    const pageFromUrl = Math.max(1, Number(searchParams.get('page')) || 1)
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
    setCurrentPage(1); // Reset to page 1 when search changes
  }, [searchTerm]);

  const handleCategoryChange = (slugOrId: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.delete('page')
    if (slugOrId === "all") {
      params.delete('category')
    } else {
      params.set('category', slugOrId)
    }
    const qs = params.toString()
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  useEffect(() => {
    if (initialProducts && initialCategories) return;
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get("/products"),
          api.get("/categories")
        ]);
        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [initialProducts, initialCategories]);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.toLowerCase();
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
          product.alternatePartNumbers.some((alt: string) => alt.toLowerCase().includes(term)));

      const matchesCategory =
        selectedCategory === "all" ||
        (() => {
          const categoryObj = categories.find(
            c => getCategorySlug(c) === selectedCategory || c.slug === selectedCategory || c._id === selectedCategory
          );
          const targetId = categoryObj ? categoryObj._id : selectedCategory;
          const productCatSlug = typeof product.category === 'object' ? getCategorySlug(product.category) : '';

          return (
            product.category?._id === targetId ||
            product.category === targetId ||
            productCatSlug === selectedCategory ||
            product.category?.slug === selectedCategory ||
            product.category?.name?.toLowerCase() === selectedCategory.toLowerCase()
          );
        })();

      const productBrand = (product.brandName || product.brand?.name || "").toLowerCase();
      const matchesBrand =
        !selectedBrand ||
        productBrand === selectedBrand.toLowerCase() ||
        product.brand?._id === selectedBrand;

      return matchesSearch && matchesCategory && matchesBrand;
    });
  }, [products, searchTerm, selectedCategory, selectedBrand, categories]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentItems = useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    return filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  }, [filteredProducts, currentPage]);

  if (loading) return <MarineLoader />;

  return (
    <main className="min-h-screen pb-20">
      {/* Page Header */}
      <div className="bg-primary pt-36 pb-20 relative overflow-hidden min-h-[50dvh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/products-hero.png" 
            alt="Marine Products" 
            fill
            unoptimized
            priority
            className="object-cover opacity-20"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-accent tracking-[0.3em] uppercase text-sm font-bold mb-4 block"
            >
              Inventory
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-wider"
            >
              Marine Products
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-white/60 max-w-2xl mx-auto"
            >
              Professional-grade marine equipment and supplies sourced directly from Alang.
            </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-20">
        <div className="mb-12 prose prose-invert max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-primary uppercase tracking-widest mb-6">
            Marine Automation &amp; Ship Spare Parts Inventory
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg max-w-4xl">
            Sourced near Alang Ship Recycling Yard in Gujarat, India, <strong>Corona Marine Parts</strong> supplies
            new, unused surplus, and used marine automation modules, engine alarm panels, fire &amp; safety
            electronics, and navigation spares—inspected before dispatch and exported worldwide.
          </p>
        </div>

        {/* Crawlable Category Directory Links for SEO */}
        <div className="mb-10 flex flex-wrap items-center gap-2.5">
          <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mr-2">
            Browse Categories:
          </span>
          {(categories.length > 0
            ? categories
            : [
                { _id: "marine-automation", slug: "marine-automation", name: "Marine Automation" },
                { _id: "industrial-electronics", slug: "industrial-electronics", name: "Industrial Electronics" },
                { _id: "fire-and-safety", slug: "fire-and-safety", name: "Fire & Safety Electronics" },
                { _id: "engine-alarms", slug: "engine-alarms", name: "Engine Alarm Systems" },
              ]
          ).map((cat) => (
            <Link
              key={`link-${cat._id}`}
              href={`/products/${getCategorySlug(cat)}`}
              className="px-3.5 py-1.5 border border-border bg-muted/20 text-xs font-semibold text-primary hover:border-accent hover:text-accent transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Specialized Functional Equipment Categories */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mr-2">
            By System / Function:
          </span>
          {[
            { slug: "plc-and-io-modules", label: "PLC & I/O Modules" },
            { slug: "marine-automation-control-modules", label: "Control Modules" },
            { slug: "marine-automation-sensors", label: "Sensors & Transmitters" },
            { slug: "pcb-cards", label: "Marine PCB Cards" },
            { slug: "odme-oil-discharge-monitoring", label: "ODME & 15ppm Bilge Alarms" },
            { slug: "fire-detection-spares", label: "Fire Detection Panels" },
            { slug: "automatic-voltage-regulators", label: "AVR Modules" },
            { slug: "oil-purifier-controls", label: "Oil Purifier Controls" },
            { slug: "steering-gear-panels", label: "Steering Gear & Rudder Panels" },
            { slug: "tank-gauging", label: "Tank Gauging & Water Ingress" },
          ].map((hub) => (
            <Link
              key={hub.slug}
              href={`/products/${hub.slug}`}
              className="px-3 py-1 border border-border/80 bg-white text-[11px] font-medium text-primary hover:border-accent hover:text-accent transition-colors"
            >
              {hub.label}
            </Link>
          ))}
        </div>

        {/* Search and Filters Bar */}
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-12 pb-8 border-b border-border">
          {/* Search */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input 
              type="text"
              placeholder="Search by part number, brand, or product name..."
              className="w-full pl-12 pr-6 py-4 bg-muted/20 border border-border focus:border-accent outline-none font-medium transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button
               onClick={() => handleCategoryChange("all")}
               className={`px-6 py-2 uppercase text-xs tracking-widest font-bold transition-all border-b-2 ${
                 selectedCategory === "all" ? "border-accent text-primary" : "border-transparent text-muted-foreground hover:text-primary"
               }`}
            >
              All
            </button>
            {categories.map((cat) => {
              const catSlug = getCategorySlug(cat);
              return (
                <button
                  key={cat._id}
                  onClick={() => handleCategoryChange(catSlug)}
                  className={`px-6 py-2 uppercase text-xs tracking-widest font-bold transition-all border-b-2 ${
                    (selectedCategory === catSlug || selectedCategory === cat.slug || selectedCategory === cat._id) ? "border-accent text-primary" : "border-transparent text-muted-foreground hover:text-primary"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setShowFilters(true)}
            className="lg:hidden w-full py-4 border border-border flex items-center justify-center gap-2 uppercase text-xs tracking-widest font-bold"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filter Categories
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {currentItems.map((product, index) => (
              <motion.div
                key={product._id}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Crawlable Pagination UI */}
        {totalPages > 1 && (
          <div className="mt-20 flex items-center justify-center gap-2">
            {currentPage > 1 ? (
              <Link
                href={buildPageHref(currentPage - 1)}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="px-6 py-3 border border-border text-[10px] font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
              >
                Prev
              </Link>
            ) : (
              <span className="px-6 py-3 border border-border text-[10px] font-bold uppercase tracking-widest opacity-30">
                Prev
              </span>
            )}
            
            <div className="flex items-center gap-1">
              {[...Array(totalPages)].map((_, i) => (
                <Link
                  key={i}
                  href={buildPageHref(i + 1)}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 flex items-center justify-center text-[10px] font-bold transition-all ${
                    currentPage === i + 1 ? "bg-accent text-white" : "border border-border hover:bg-muted"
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
                className="px-6 py-3 border border-border text-[10px] font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
              >
                Next
              </Link>
            ) : (
              <span className="px-6 py-3 border border-border text-[10px] font-bold uppercase tracking-widest opacity-30">
                Next
              </span>
            )}
          </div>
        )}

        {filteredProducts.length === 0 && (
           <div className="text-center py-40 border border-dashed border-border mt-10">
              <h2 className="text-2xl font-bold text-muted-foreground uppercase opacity-50 tracking-widest italic">No matching inventory found</h2>
           </div>
        )}
      </div>

      {/* Mobile Filters Drawer Overlay */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 bg-black/50 z-[100]"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="fixed right-0 top-0 h-full w-[280px] bg-white z-[101] p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-10">
                 <h2 className="text-xl font-bold uppercase text-primary">Filters</h2>
                 <button onClick={() => setShowFilters(false)}><X className="w-6 h-6" /></button>
              </div>
              <div className="space-y-4">
                 <button 
                  onClick={() => { handleCategoryChange("all"); setShowFilters(false); }}
                  className={`w-full text-left py-3 px-4 uppercase text-xs tracking-widest font-bold ${selectedCategory === "all" ? "bg-accent text-white" : "hover:bg-muted"}`}
                 >
                   All Categories
                 </button>
                 {categories.map((cat) => {
                    const catSlug = getCategorySlug(cat);
                    return (
                      <button 
                        key={cat._id}
                        onClick={() => { handleCategoryChange(catSlug); setShowFilters(false); }}
                        className={`w-full text-left py-3 px-4 uppercase text-xs tracking-widest font-bold ${(selectedCategory === catSlug || selectedCategory === cat.slug || selectedCategory === cat._id) ? "bg-accent text-white" : "hover:bg-muted"}`}
                      >
                        {cat.name}
                      </button>
                    );
                 })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* SEO Content Section / Buying Guide */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-32 pt-20 border-t border-border">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-xl font-bold text-primary uppercase tracking-widest mb-6">Marine Equipment Guide</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              When sourcing replacement marine electronics or machinery spares, exact part number and
              revision matching are critical. Supplying inspected new, unused surplus, and used equipment
              from Bhavnagar near Alang helps ship owners keep legacy and discontinued shipboard systems in service.
            </p>
            <div className="flex flex-wrap gap-4 mt-4 text-xs font-bold uppercase tracking-widest">
              <Link href="/warranty-and-testing" className="text-primary underline hover:text-accent">
                Testing &amp; Warranty Policy
              </Link>
              <Link href="/shipping-and-export" className="text-primary underline hover:text-accent">
                Shipping &amp; Export Guide
              </Link>
            </div>
          </div>
          <div className="bg-muted/30 p-8 border border-border">
            <h3 className="text-xl font-bold text-primary uppercase tracking-widest mb-6">How We Inspect &amp; Dispatch</h3>
            <ul className="space-y-4">
              <li className="flex gap-4 text-sm text-muted-foreground">
                <span className="text-accent font-bold">01.</span>
                <span>Original marine components sourced from decommissioned vessels and approved suppliers.</span>
              </li>
              <li className="flex gap-4 text-sm text-muted-foreground">
                <span className="text-accent font-bold">02.</span>
                <span>Clear condition grading (New, Unused Surplus, or Used) confirmed on every quote.</span>
              </li>
              <li className="flex gap-4 text-sm text-muted-foreground">
                <span className="text-accent font-bold">03.</span>
                <span>Pre-dispatch nameplate photos and ESD/export packaging shipped worldwide from Gujarat.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}
