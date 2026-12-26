"use client"

import { useState, useEffect, useMemo } from "react"
import { useParams, usePathname, useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Search, ChevronRight } from "lucide-react"
import api from "@/lib/api"
import { MarineLoader } from "@/components/common/marine-loader"
import { motion, AnimatePresence } from "framer-motion"
import { ProductCard } from "@/components/product-card"
import Breadcrumbs from "@/components/seo/breadcrumbs"
import { FaqSection } from "@/components/boty/faq-section"
import { CategorySeoProfile, getCategorySeoProfile } from "@/lib/category-seo"
import { getGuidesForCategory } from "@/lib/editorial-guides"
import { FaqEntry, getCategoryFaqs } from "@/lib/seo-faqs"
import { trackConversion } from "@/lib/analytics"
import { getCategorySlug } from "@/lib/utils"

export default function CategoryContent({
  initialProducts,
  initialCategory,
  initialAllCategories,
  faqs,
  seoProfile,
  initialPage = 1,
}: {
  initialProducts?: any[]
  initialCategory?: any
  initialAllCategories?: any[]
  faqs?: FaqEntry[]
  seoProfile?: CategorySeoProfile
  initialPage?: number
}) {
  const params = useParams()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const categorySlug = params.category as string
  
  const [products, setProducts] = useState<any[]>(initialProducts || [])
  const [categoryInfo, setCategoryInfo] = useState<any>(initialCategory || null)
  const [allCategories, setAllCategories] = useState<any[]>(initialAllCategories || [])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(initialProducts === undefined)
  const [currentPage, setCurrentPage] = useState(() => {
    const p = Number(searchParams.get('page'))
    return Number.isFinite(p) && p > 0 ? p : Math.max(1, initialPage)
  })
  const itemsPerPage = 24

  const buildPageHref = (pageNum: number) => {
    const nextParams = new URLSearchParams(searchParams.toString())
    if (pageNum <= 1) {
      nextParams.delete('page')
    } else {
      nextParams.set('page', String(pageNum))
    }
    const qs = nextParams.toString()
    return qs ? `${pathname}?${qs}` : pathname
  }

  useEffect(() => {
    const pageFromUrl = Math.max(1, Number(searchParams.get('page')) || 1)
    if (pageFromUrl !== currentPage) {
      setCurrentPage(pageFromUrl)
    }
  }, [searchParams])

  useEffect(() => {
    if (initialProducts !== undefined && initialCategory !== undefined) return;
    const fetchData = async () => {
      try {
        setLoading(true)
        
        // Fetch categories to find the current one
        const categoriesRes = await api.get("/categories")
        setAllCategories(categoriesRes.data)
        
        const currentCategory = categoriesRes.data.find((c: any) => 
          c.slug === categorySlug || getCategorySlug(c) === categorySlug || c._id === categorySlug
        )
        setCategoryInfo(currentCategory)
        
        // Fetch products for this category
        if (currentCategory) {
          const productsRes = await api.get(`/products?category=${currentCategory._id}`)
          setProducts(productsRes.data)
        } else {
          // Try fetching all products and filter client-side
          const productsRes = await api.get("/products")
          const filtered = productsRes.data.filter((p: any) => 
            p.category?.slug === categorySlug || 
            p.category?.name?.toLowerCase().replace(/\s+/g, '-') === categorySlug
          )
          setProducts(filtered)
          if (filtered.length > 0 && filtered[0].category) {
            setCategoryInfo(filtered[0].category)
          }
        }
      } catch (error) {
        console.error("Error fetching category data:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [categorySlug, initialProducts, initialCategory])

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return products
    return products.filter((product) =>
      product.title?.toLowerCase().includes(term) ||
      product.summary?.toLowerCase().includes(term) ||
      product.description?.toLowerCase().includes(term) ||
      product.brandName?.toLowerCase().includes(term) ||
      product.modelNumber?.toLowerCase().includes(term) ||
      product.mpn?.toLowerCase().includes(term) ||
      product.sku?.toLowerCase().includes(term) ||
      product.primaryKeyword?.toLowerCase().includes(term)
    )
  }, [products, searchTerm])

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredProducts.slice(start, start + itemsPerPage)
  }, [filteredProducts, currentPage])

  const activeSeoProfile = useMemo(
    () => seoProfile || getCategorySeoProfile(categorySlug, categoryInfo?.name),
    [seoProfile, categorySlug, categoryInfo?.name]
  )
  const categoryName = activeSeoProfile.name || categoryInfo?.name || categorySlug
  const categoryFaqs = faqs && faqs.length > 0 ? faqs : getCategoryFaqs(categoryName)
  const categoryGuides = useMemo(
    () => getGuidesForCategory(activeSeoProfile.slug || categorySlug),
    [activeSeoProfile.slug, categorySlug]
  )

  if (loading) return <MarineLoader />

  return (
    <main className="min-h-screen pb-20">
      {/* Hero Section with Category Name */}
      <div className="bg-primary pt-36 pb-20 relative overflow-hidden min-h-[40dvh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src={categoryInfo?.image || "/products-hero.png"} 
            alt={`${categoryName} - Marine Spare Parts from Alang Shipyard`}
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
            Category
          </motion.span>
          {/* H1 tag with category name — CRITICAL for SEO */}
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-wider"
          >
            {activeSeoProfile.h1 || categoryName}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/75 max-w-2xl mx-auto"
          >
            New, unused surplus &amp; used marine spares · Bhavnagar, near Alang Shipyard, India · Worldwide Export
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-12">
        {/* Breadcrumb - helps Google understand page hierarchy */}
        <Breadcrumbs items={[
          { label: 'Products', href: '/products' },
          ...(activeSeoProfile.parentCluster ? [{ label: activeSeoProfile.parentCluster.label, href: activeSeoProfile.parentCluster.href }] : []),
          { label: categoryName, href: `/products/${categorySlug}` },
        ]} />

        {/* Direct AEO Intro — Concise 2-3 Sentence Answer */}
        <div className="mt-8 mb-8 space-y-4">
          <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-4xl">
            {categoryInfo?.description && categoryInfo.description.trim().length > 80
              ? categoryInfo.description
              : activeSeoProfile.intro}
          </p>
          {activeSeoProfile.parentCluster && (
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Part of the{" "}
              <Link href={activeSeoProfile.parentCluster.href} className="text-accent underline hover:text-primary">
                {activeSeoProfile.parentCluster.label}
              </Link>{" "}
              range
            </p>
          )}
        </div>

        {/* Product List First — Search Bar + Inventory Grid */}
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-10 pb-6 border-b border-border">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input 
              type="text"
              placeholder={`Search ${categoryName.toLowerCase()} by part number or model...`}
              className="w-full pl-12 pr-6 py-4 bg-muted/20 border border-border focus:border-accent outline-none font-medium transition-all"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            />
          </div>
          <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest">
            {filteredProducts.length > 0
              ? `${filteredProducts.length} Units Listed`
              : "Part-Number Sourcing Available"}
          </p>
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

        {/* Crawlable Pagination */}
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
          <div className="text-center py-20 px-6 bg-muted/20 border border-border mt-10">
            <h2 className="text-2xl font-bold text-primary uppercase tracking-widest mb-3">
              Request {categoryName} Availability
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-8">
              Many {categoryName.toLowerCase()} units are matched directly from our incoming Alang stock by
              manufacturer part number and revision. Send us your nameplate photo or model code for live stock
              status and condition details within 24 hours.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors"
              >
                Request a Quote
              </Link>
              <button
                type="button"
                onClick={() => {
                  trackConversion('whatsapp_click', { location: 'category_empty_state', category: categoryName })
                  window.open(`https://wa.me/919376502550?text=${encodeURIComponent(`Please check stock and quote for ${categoryName} spare parts.`)}`, '_blank', 'noopener,noreferrer')
                }}
                className="px-8 py-3 bg-[#25D366] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1da851] transition-colors cursor-pointer"
              >
                WhatsApp Part Number
              </button>
              <Link
                href="/products"
                className="px-8 py-3 border border-border text-primary text-xs font-bold uppercase tracking-widest hover:bg-muted transition-colors"
              >
                Browse All Products
              </Link>
            </div>
          </div>
        )}

        {/* Marine Automation Topic Cluster Navigation */}
        {Array.isArray(activeSeoProfile.relatedClusterLinks) && activeSeoProfile.relatedClusterLinks.length > 0 && (
          <div className="mt-20 pt-16 border-t border-border">
            <h2 className="text-lg font-bold text-primary uppercase tracking-widest mb-2">
              Marine Automation Topic Cluster
            </h2>
            <p className="text-sm text-muted-foreground mb-6 max-w-3xl">
              Explore related automation categories and control subsystems stocked by Corona Marine Parts.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeSeoProfile.parentCluster && (
                <Link
                  href={activeSeoProfile.parentCluster.href}
                  className="p-4 bg-primary text-white border border-primary hover:bg-accent hover:border-accent transition-colors flex flex-col justify-between"
                >
                  <span className="text-xs font-bold uppercase tracking-wider">
                    &larr; Main: {activeSeoProfile.parentCluster.label}
                  </span>
                  <span className="text-[11px] text-white/75 mt-1">
                    Full marine automation hub &amp; overview
                  </span>
                </Link>
              )}
              {activeSeoProfile.relatedClusterLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-4 bg-muted/20 border border-border hover:border-accent hover:bg-accent/5 transition-colors flex flex-col justify-between"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {item.label} &rarr;
                  </span>
                  {item.note && (
                    <span className="text-[11px] text-muted-foreground mt-1">
                      {item.note}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Popular Brands & Typical Applications */}
        <div className="mt-20 pt-16 border-t border-border grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-lg font-bold text-primary uppercase tracking-widest mb-5">
              Popular {categoryName} Brands
            </h2>
            <div className="flex flex-wrap gap-3 mb-5">
              {activeSeoProfile.popularBrands.map((brand) => (
                <Link
                  key={brand.slug}
                  href={`/brand/${brand.slug}`}
                  className="px-4 py-2.5 bg-muted/30 border border-border text-xs font-bold uppercase tracking-wider text-primary hover:border-accent hover:text-accent transition-colors"
                >
                  {brand.name}
                </Link>
              ))}
            </div>
            <Link
              href="/brands"
              className="text-xs font-bold uppercase tracking-widest text-accent hover:underline block mb-8"
            >
              View All Marine Manufacturers &rarr;
            </Link>
            {categoryGuides.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">
                  Related Technical Guides
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categoryGuides.map((g) => (
                    <Link
                      key={g.slug}
                      href={`/blog/${g.slug}`}
                      className="px-3.5 py-2 bg-white border border-border text-xs font-semibold text-primary hover:border-accent hover:text-accent transition-colors"
                    >
                      {g.shortLabel} &rarr;
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div>
            <h2 className="text-lg font-bold text-primary uppercase tracking-widest mb-5">
              Typical Shipboard Applications
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {activeSeoProfile.applications.map((appItem, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-accent font-bold">0{idx + 1}.</span>
                  <span>{appItem}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Categories - Normalized Canonical Links */}
        {allCategories.length > 1 && (
          <div className="mt-24 pt-16 border-t border-border">
            <h3 className="text-xl font-bold text-primary uppercase tracking-widest mb-8">
              Browse More Marine Parts Categories
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {allCategories
                .filter(c => getCategorySeoProfile(getCategorySlug(c) || c.name || '', c.name).slug !== activeSeoProfile.slug && c._id !== categoryInfo?._id)
                .map((cat) => {
                  const profile = getCategorySeoProfile(getCategorySlug(cat) || cat.name || '', cat.name)
                  const cleanLabel = String(cat.name || profile.name).replace(/alaram/gi, 'Alarm')
                  return (
                    <Link 
                      key={cat._id} 
                      href={`/products/${profile.slug}`}
                      className="flex items-center justify-between p-4 bg-muted/20 border border-border hover:border-accent hover:bg-accent/5 transition-all group"
                    >
                      <span className="text-xs font-bold uppercase tracking-widest text-primary group-hover:text-accent transition-colors">
                        {cleanLabel === 'Automation' ? 'Marine Automation' : cleanLabel}
                      </span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                    </Link>
                  )
                })}
            </div>
          </div>
        )}

        {/* Buying Help: Reading Part Numbers, Condition Grades & Quote Checklist */}
        <div className="mt-20 pt-16 border-t border-border">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-xl font-bold text-primary uppercase tracking-widest mb-6">
                Buying Help: Part Numbers, Condition &amp; Export
              </h3>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex gap-4">
                  <span className="text-accent font-bold">01.</span>
                  <span>
                    <strong>How to Read a Part Number:</strong> Match the maker code, exact part number (including suffix/revision), and voltage label. See our{" "}
                    <Link href="/blog/how-to-identify-marine-automation-part-nameplate" className="text-primary underline hover:text-accent font-semibold">
                      Nameplate Identification Guide
                    </Link>.
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="text-accent font-bold">02.</span>
                  <span>
                    <strong>Clear Condition Grades:</strong> Every {categoryName.toLowerCase()} listing states New,
                    Unused Surplus, or Used condition transparently on the quote.
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="text-accent font-bold">03.</span>
                  <span>
                    <strong>Inspection &amp; Warranty:</strong> {activeSeoProfile.inspectionNote}{" "}
                    <Link href="/warranty-and-testing" className="text-primary underline hover:text-accent">
                      Testing &amp; Warranty Policy
                    </Link>.
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="text-accent font-bold">04.</span>
                  <span>
                    <strong>Obsolete &amp; Worldwide Shipping:</strong> Looking for a discontinued item? Check{" "}
                    <Link href="/obsolete-marine-automation-parts" className="text-primary underline hover:text-accent">
                      Obsolete Spares Sourcing
                    </Link>{" "}
                    or read our{" "}
                    <Link href="/shipping-and-export" className="text-primary underline hover:text-accent">
                      Shipping &amp; Export Details
                    </Link>.
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-muted/30 p-8 border border-border">
              <h3 className="text-xl font-bold text-primary uppercase tracking-widest mb-6">
                What to Send for a {categoryName} Quote
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Send the maker, model, exact part number (plus revision if shown), required quantity, and a clear nameplate photograph. Our Bhavnagar desk confirms condition, photos, and shipping options.
              </p>
              <div className="space-y-3">
                <Link
                  href={`/contact?part=${encodeURIComponent(categoryName)}`}
                  className="block w-full py-3 text-center bg-accent text-white text-xs font-bold uppercase tracking-widest hover:bg-primary transition-colors"
                >
                  Request a Quote Online
                </Link>
                <a
                  href="tel:+919376502550"
                  onClick={() => trackConversion('phone_click', { location: 'category_page', category: categoryName })}
                  className="block w-full py-3 text-center bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors"
                >
                  Call: +91 93765 02550
                </a>
                <button
                  type="button"
                  onClick={() => {
                    trackConversion('whatsapp_click', { location: 'category_page', category: categoryName })
                    window.open(`https://wa.me/919376502550?text=${encodeURIComponent(`I'm looking for ${categoryName} marine spare parts`)}`, '_blank', 'noopener,noreferrer')
                  }}
                  className="block w-full py-3 text-center bg-[#25D366] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1da851] transition-colors cursor-pointer"
                >
                  WhatsApp Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Visible Category FAQs matching FAQPage JSON-LD */}
        <FaqSection
          compact
          faqs={categoryFaqs}
          eyebrow={`${categoryName} FAQs`}
          heading={`Common Questions About ${categoryName}`}
        />
      </div>
    </main>
  )
}
