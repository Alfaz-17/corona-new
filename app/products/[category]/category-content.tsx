"use client"

import { useState, useEffect, useMemo, useRef } from "react"
import { useParams, usePathname, useSearchParams } from "next/navigation"
import Link from "next/link"
import PrCatalogueLinks from "@/components/pr-catalogue-links"
import { BwtsCategoryDetails, BwtsEnquiryButtons } from "@/components/bwts-category-details"
import { Search, ChevronRight, Mail } from "lucide-react"
import api from "@/lib/api"
import { MarineLoader } from "@/components/common/marine-loader"
import { PageHero } from "@/components/common/page-hero"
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
    const p = Number(searchParams.get("page"))
    return Number.isFinite(p) && p > 0 ? p : Math.max(1, initialPage)
  })
  const itemsPerPage = 24

  const buildPageHref = (pageNum: number) => {
    const nextParams = new URLSearchParams(searchParams.toString())
    if (pageNum <= 1) {
      nextParams.delete("page")
    } else {
      nextParams.set("page", String(pageNum))
    }
    const qs = nextParams.toString()
    return qs ? `${pathname}?${qs}` : pathname
  }

  useEffect(() => {
    const pageFromUrl = Math.max(1, Number(searchParams.get("page")) || 1)
    if (pageFromUrl !== currentPage) setCurrentPage(pageFromUrl)
  }, [searchParams])

  useEffect(() => {
    if (initialProducts !== undefined && initialCategory !== undefined) return
    const fetchData = async () => {
      try {
        setLoading(true)
        const categoriesRes = await api.get("/categories")
        setAllCategories(categoriesRes.data)

        const currentCategory = categoriesRes.data.find(
          (c: any) =>
            c.slug === categorySlug ||
            getCategorySlug(c) === categorySlug ||
            c._id === categorySlug
        )
        setCategoryInfo(currentCategory)

        if (currentCategory) {
          const productsRes = await api.get(`/products?category=${currentCategory._id}`)
          setProducts(productsRes.data)
        } else {
          const productsRes = await api.get("/products")
          const filtered = productsRes.data.filter(
            (p: any) =>
              p.category?.slug === categorySlug ||
              p.category?.name?.toLowerCase().replace(/\s+/g, "-") === categorySlug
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
    return products.filter(
      (product) =>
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

  const trackedListRef = useRef<string | null>(null)
  useEffect(() => {
    if (loading) return
    const listKey = activeSeoProfile.slug || categorySlug
    if (!listKey || trackedListRef.current === listKey) return
    trackedListRef.current = listKey
    trackConversion("view_item_list", {
      item_list_id: listKey,
      item_list_name: categoryName,
      item_count: products.length,
    })
  }, [loading, activeSeoProfile.slug, categorySlug, categoryName, products.length])

  const lastCatSearchRef = useRef("")
  useEffect(() => {
    const trimmed = searchTerm.trim()
    if (trimmed.length < 3 || trimmed === lastCatSearchRef.current) return
    const timer = setTimeout(() => {
      lastCatSearchRef.current = trimmed
      trackConversion("search", {
        search_term: trimmed,
        search_location: `category_${activeSeoProfile.slug || categorySlug}`,
        results_count: filteredProducts.length,
      })
    }, 900)
    return () => clearTimeout(timer)
  }, [searchTerm, filteredProducts.length, activeSeoProfile.slug, categorySlug])

  if (loading) return <MarineLoader />

  return (
    <main className="min-h-screen bg-background pb-20">
      <PageHero
        eyebrow="Equipment Category"
        title={activeSeoProfile.h1 || categoryName}
        subtitle="New, unused surplus & used marine spares · Bhavnagar, near Alang Shipyard, India · Worldwide Export"
        image={categoryInfo?.image || "/products-hero.png"}
        compact
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 sm:pt-8 md:pt-10">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: "Products", href: "/products" },
            ...(activeSeoProfile.parentCluster
              ? [
                  {
                    label: activeSeoProfile.parentCluster.label,
                    href: activeSeoProfile.parentCluster.href,
                  },
                ]
              : []),
            { label: categoryName, href: `/products/${categorySlug}` },
          ]}
        />

        {/* Intro Card */}
        <div className="mt-4 mb-8 bg-white rounded-xl border border-border p-6 md:p-7 marine-shadow space-y-3">
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base max-w-4xl">
            {categoryInfo?.description && categoryInfo.description.trim().length > 80
              ? categoryInfo.description
              : activeSeoProfile.intro}
          </p>
          {activeSeoProfile.slug === "ballast-water-treatment-systems" && <BwtsEnquiryButtons />}
          {activeSeoProfile.parentCluster && (
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Part of the{" "}
              <Link
                href={activeSeoProfile.parentCluster.href}
                className="text-accent underline hover:text-primary"
              >
                {activeSeoProfile.parentCluster.label}
              </Link>{" "}
              range
            </p>
          )}
        </div>

        {activeSeoProfile.slug === "pr-electronics" && <div className="mb-8"><PrCatalogueLinks /></div>}

        {/* Search Bar + Count */}
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between mb-7">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-light" />
            <input
              type="text"
              placeholder={`Search ${categoryName.toLowerCase()} by part number or model...`}
              className="w-full pl-12 pr-4 py-3.5 rounded-lg bg-white border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none text-sm font-medium text-primary shadow-sm transition-all"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                setCurrentPage(1)
              }}
            />
          </div>
          <span className="text-sm font-bold text-primary">
            {filteredProducts.length > 0
              ? `${filteredProducts.length} Units Listed`
              : "Part-Number Sourcing Available"}
          </span>
        </div>

        {/* Product Grid */}
        {currentItems.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {currentItems.map((product) => (
              <ProductCard key={product._id} product={product} tone="light" />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-6 bg-white rounded-xl border border-border marine-shadow">
            <h2 className="text-2xl font-extrabold text-primary mb-3">
              Request {categoryName} Availability
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-7">
              Many {categoryName.toLowerCase()} units are matched directly from our incoming Alang stock by manufacturer part number and revision. Send us your nameplate photo or model code for live stock status within 24 hours.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="px-7 py-3 rounded-md bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-colors"
              >
                Request a Quote
              </Link>
              <a
                href={`mailto:sales@coronamarineparts.com?subject=${encodeURIComponent(`Stock & Quote Request: ${categoryName}`)}`}
                onClick={() =>
                  trackConversion("email_click", {
                    location: "category_empty_state",
                    category: categoryName,
                  })
                }
                className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-accent hover:bg-accent-dark text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email Part Number
              </a>
              <Link
                href="/products"
                className="px-7 py-3 rounded-md border border-border text-primary text-xs font-bold uppercase tracking-wider hover:bg-muted transition-colors"
              >
                Browse All Products
              </Link>
            </div>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
            {currentPage > 1 ? (
              <Link
                href={buildPageHref(currentPage - 1)}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="px-4 py-2 rounded-lg bg-white border border-border text-xs font-bold text-primary hover:bg-primary/5"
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
                className="px-4 py-2 rounded-lg bg-white border border-border text-xs font-bold text-primary hover:bg-primary/5"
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

        {activeSeoProfile.slug === "ballast-water-treatment-systems" && <BwtsCategoryDetails />}

        {/* Topic Cluster Navigation */}
        {Array.isArray(activeSeoProfile.relatedClusterLinks) &&
          activeSeoProfile.relatedClusterLinks.length > 0 && (
            <section className="mt-16 pt-12 border-t border-border">
              <h2 className="text-xl font-extrabold text-primary mb-2">
                Marine Automation Topic Cluster
              </h2>
              <p className="text-sm text-muted-foreground mb-6 max-w-3xl">
                Explore related automation categories and control subsystems stocked by Corona Marine Parts.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeSeoProfile.parentCluster && (
                  <Link
                    href={activeSeoProfile.parentCluster.href}
                    className="p-5 rounded-xl bg-primary text-white hover:bg-primary-light transition-colors flex flex-col justify-between shadow-md"
                  >
                    <span className="text-sm font-bold">
                      &larr; Main: {activeSeoProfile.parentCluster.label}
                    </span>
                    <span className="text-xs text-white/75 mt-1">
                      Full marine automation hub &amp; overview
                    </span>
                  </Link>
                )}
                {activeSeoProfile.relatedClusterLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="p-5 rounded-xl bg-white border border-border hover:border-primary hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <span className="text-sm font-bold text-primary">
                      {item.label} &rarr;
                    </span>
                    {item.note && (
                      <span className="text-xs text-muted-foreground mt-1">{item.note}</span>
                    )}
                  </Link>
                ))}
              </div>
            </section>
          )}

        {/* Popular Brands & Applications */}
        <section className="mt-16 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-border p-7 marine-shadow">
            <h2 className="text-lg font-extrabold text-primary mb-4">
              Popular {categoryName} Brands
            </h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {activeSeoProfile.popularBrands.map((brand) => (
                <Link
                  key={brand.slug}
                  href={`/brand/${brand.slug}`}
                  className="px-3.5 py-2 rounded-lg bg-background border border-border text-xs font-bold text-primary hover:border-accent hover:text-accent transition-colors"
                >
                  {brand.name}
                </Link>
              ))}
            </div>
            <Link
              href="/brands"
              className="text-xs font-bold text-accent hover:underline block mb-6"
            >
              View All Marine Manufacturers &rarr;
            </Link>
            {categoryGuides.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                  Related Technical Guides
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categoryGuides.map((g) => (
                    <Link
                      key={g.slug}
                      href={`/blog/${g.slug}`}
                      className="px-3 py-1.5 rounded-md bg-background border border-border text-xs font-semibold text-primary hover:border-primary transition-colors"
                    >
                      {g.shortLabel} &rarr;
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-border p-7 marine-shadow">
            <h2 className="text-lg font-extrabold text-primary mb-4">
              Typical Shipboard Applications
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {activeSeoProfile.applications.map((appItem, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-accent font-extrabold">0{idx + 1}.</span>
                  <span>{appItem}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Browse More Categories */}
        {allCategories.length > 1 && (
          <section className="mt-16 pt-12 border-t border-border">
            <h3 className="text-lg font-extrabold text-primary mb-6">
              Browse More Marine Parts Categories
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {allCategories
                .filter(
                  (c) =>
                    getCategorySeoProfile(getCategorySlug(c) || c.name || "", c.name).slug !==
                      activeSeoProfile.slug && c._id !== categoryInfo?._id
                )
                .map((cat) => {
                  const profile = getCategorySeoProfile(
                    getCategorySlug(cat) || cat.name || "",
                    cat.name
                  )
                  const cleanLabel = String(cat.name || profile.name).replace(/alaram/gi, "Alarm")
                  return (
                    <Link
                      key={cat._id}
                      href={`/products/${profile.slug}`}
                      className="flex items-center justify-between p-4 rounded-xl bg-white border border-border hover:border-primary hover:shadow-sm transition-all group"
                    >
                      <span className="text-xs font-bold text-primary group-hover:text-accent transition-colors">
                        {cleanLabel === "Automation" ? "Marine Automation" : cleanLabel}
                      </span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors shrink-0" />
                    </Link>
                  )
                })}
            </div>
          </section>
        )}

        {/* Buying Help & CTA */}
        <section className="mt-16 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-border p-7 marine-shadow">
            <h3 className="text-lg font-extrabold text-primary mb-5">
              Buying Help: Part Numbers, Condition &amp; Export
            </h3>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-accent font-extrabold">01.</span>
                <span>
                  <strong className="text-primary">How to Read a Part Number:</strong> Match the maker code, exact part number (including suffix/revision), and voltage label. See our{" "}
                  <Link
                    href="/blog/how-to-identify-marine-automation-part-nameplate"
                    className="text-primary underline hover:text-accent font-semibold"
                  >
                    Nameplate Identification Guide
                  </Link>
                  .
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-extrabold">02.</span>
                <span>
                  <strong className="text-primary">Clear Condition Grades:</strong> Every {categoryName.toLowerCase()} listing states New, Unused Surplus, or Used condition transparently on the quote.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-extrabold">03.</span>
                <span>
                  <strong className="text-primary">Inspection &amp; Warranty:</strong>{" "}
                  {activeSeoProfile.inspectionNote}{" "}
                  <Link href="/warranty-and-testing" className="text-primary underline hover:text-accent">
                    Testing &amp; Warranty Policy
                  </Link>
                  .
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-extrabold">04.</span>
                <span>
                  <strong className="text-primary">Obsolete &amp; Worldwide Shipping:</strong> Looking for a discontinued item? Check{" "}
                  <Link href="/obsolete-marine-automation-parts" className="text-primary underline hover:text-accent">
                    Obsolete Spares Sourcing
                  </Link>{" "}
                  or read our{" "}
                  <Link href="/shipping-and-export" className="text-primary underline hover:text-accent">
                    Shipping &amp; Export Details
                  </Link>
                  .
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-primary-dark text-white rounded-xl p-7 shadow-lg flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-extrabold mb-3">
                What to Send for a {categoryName} Quote
              </h3>
              <p className="text-sm text-white/75 leading-relaxed mb-6">
                Send the maker, model, exact part number (plus revision if shown), required quantity, and a clear nameplate photograph. Our Bhavnagar desk confirms condition, photos, and shipping options.
              </p>
            </div>
            <div className="space-y-2.5">
              <Link
                href={`/contact?part=${encodeURIComponent(categoryName)}`}
                className="block w-full py-3 rounded-lg text-center bg-accent hover:bg-accent-dark text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Request a Quote Online
              </Link>
              <a
                href={`mailto:sales@coronamarineparts.com?subject=${encodeURIComponent(`${categoryName} Spare Parts Quote`)}`}
                onClick={() =>
                  trackConversion("email_click", {
                    location: "category_page",
                    category: categoryName,
                  })
                }
                className="block w-full py-3 rounded-lg text-center bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Email: sales@coronamarineparts.com
              </a>
            </div>
          </div>
        </section>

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
