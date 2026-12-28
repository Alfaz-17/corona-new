"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Phone,
  ShieldCheck,
  Clock,
  Globe,
  X,
  MessageCircle,
  CheckCircle2,
  Share2,
  Mail,
  Camera,
} from "lucide-react"
import api from "@/lib/api"
import { MarineLoader } from "@/components/common/marine-loader"
import { OrderForm } from "@/components/order-form"
import { ProductCard } from "@/components/product-card"
import Breadcrumbs from "@/components/seo/breadcrumbs"
import { getProductFaqs } from "@/lib/seo-faqs"
import {
  getPrimaryBrandLabel,
  getProductAngleAlt,
  getProductAngleLabel,
  getProductBrandLinks,
  getProductRawImages,
  getProductSeoImageUrl,
  isPlaceholderBrand,
} from "@/lib/site-config"
import { trackConversion } from "@/lib/analytics"
import { getCategorySlug, getProductSlug } from "@/lib/utils"
import { getRelevantCategoriesForProduct } from "@/lib/category-seo"
import { getRelevantGuidesForProduct } from "@/lib/editorial-guides"

type TabId = "specs" | "description" | "shipping" | "faq" | "photos"

export default function ProductDetailContent({
  slug,
  initialProduct,
  initialRelatedProducts,
  initialRelatedCategories,
  initialRelatedBrands,
  initialRelatedGuides,
}: {
  slug: string
  initialProduct?: any
  initialRelatedProducts?: any[]
  initialRelatedCategories?: Array<{ slug: string; name: string }>
  initialRelatedBrands?: Array<{ slug: string; name: string }>
  initialRelatedGuides?: Array<{ slug: string; title: string; shortLabel?: string }>
}) {
  const [product, setProduct] = useState<any>(initialProduct || null)
  const [relatedProducts, setRelatedProducts] = useState<any[]>(initialRelatedProducts || [])
  const [loading, setLoading] = useState(!initialProduct)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState<TabId>("specs")
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    if (initialProduct) return
    const fetchProduct = async () => {
      try {
        setLoading(true)
        const { data } = await api.get(`/products/${slug}`)
        setProduct(data)
        if (data?.category?._id) {
          const relatedRes = await api.get(`/products?category=${data.category._id}`)
          setRelatedProducts(
            relatedRes.data.filter((p: any) => p._id !== data._id).slice(0, 4)
          )
        }
      } catch (err) {
        console.error("Error fetching product:", err)
      } finally {
        setLoading(false)
      }
    }
    if (slug) fetchProduct()
  }, [slug, initialProduct])

  useEffect(() => {
    if (product && product.slug && slug === product._id) {
      const newPath = `/product/${product.slug}`
      window.history.replaceState({ ...window.history.state, as: newPath, url: newPath }, "", newPath)
    }
  }, [product, slug])

  if (loading && !product) return <MarineLoader />
  if (!product) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center space-y-4 pt-32 px-5 text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-primary">Product Not Found</h2>
        <Link
          href="/products"
          className="px-7 py-3 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary-light transition-colors"
        >
          Back to Products
        </Link>
      </div>
    )
  }

  const rawImages = getProductRawImages(product)
  const allSeoImages = rawImages.map((rawUrl, idx) => getProductSeoImageUrl(product, idx) || rawUrl)
  const hasUploadedImages = allSeoImages.length > 0
  const displayImages = allSeoImages
  const totalImages = displayImages.length

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1))
  }
  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1))
  }

  const brandLabel = getPrimaryBrandLabel(product)
  const conditionLabel =
    product.condition === "new"
      ? "New"
      : product.condition === "unused"
        ? "Unused Surplus"
        : "Used"

  const partNumberValue = [product.modelNumber, product.mpn || product.sku]
    .filter(Boolean)
    .join(" / ")

  const partQueryParam =
    [brandLabel, product.modelNumber, product.mpn || product.sku].filter(Boolean).join(" ") ||
    product.title

  const backHref = product.category
    ? `/products/${getCategorySlug(product.category)}`
    : "/products"

  const customFaqs: Array<{ question: string; answer: string }> = Array.isArray(product.faq)
    ? product.faq
        .filter((f: any) => f && f.question?.trim() && f.answer?.trim())
        .map((f: any) => ({ question: f.question.trim(), answer: f.answer.trim() }))
    : []
  const productFaqs: Array<{ question: string; answer: string }> =
    customFaqs.length > 0
      ? customFaqs
      : getProductFaqs(
          product.title,
          product.category?.name || "Marine Equipment",
          conditionLabel === "Unused Surplus" ? "Unused" : conditionLabel
        )

  const matchedCategories =
    Array.isArray(initialRelatedCategories) && initialRelatedCategories.length > 0
      ? initialRelatedCategories
      : getRelevantCategoriesForProduct(product, 4)
  const matchedBrands =
    Array.isArray(initialRelatedBrands) && initialRelatedBrands.length > 0
      ? initialRelatedBrands
      : getProductBrandLinks(product)
  const matchedGuides =
    Array.isArray(initialRelatedGuides) && initialRelatedGuides.length > 0
      ? initialRelatedGuides
      : getRelevantGuidesForProduct(product)

  const compatibleText =
    product.compatibleWith ||
    product.specifications?.["Compatible Systems"] ||
    product.specifications?.["Compatibility"] ||
    ""

  const altPartNumbers: string[] = Array.isArray(product.alternatePartNumbers)
    ? product.alternatePartNumbers.filter(Boolean)
    : []

  const specRows: Array<{ label: string; value: string; mono?: boolean }> = [
    ...(brandLabel ? [{ label: "Brand", value: brandLabel }] : []),
    ...(product.modelNumber ? [{ label: "Model", value: String(product.modelNumber) }] : []),
    ...(product.mpn || product.sku
      ? [{ label: "Part Number", value: String(product.mpn || product.sku), mono: true }]
      : []),
    { label: "Condition", value: conditionLabel },
    { label: "Dispatch", value: "Within 24 Hours (In-Stock)" },
    { label: "Return Policy", value: "30-Day Return & Replacement" },
    { label: "Origin", value: "Alang / Bhavnagar, Gujarat, India" },
  ]

  const specs =
    product.specifications && typeof product.specifications === "object"
      ? product.specifications
      : {}
  const reservedKeys = new Set([
    "condition",
    "sourcing",
    "origin",
    "dispatch",
    "return policy",
    ...(brandLabel ? ["manufacturer", "brand", "maker"] : []),
    ...(product.modelNumber ? ["model", "model number", "model no"] : []),
    ...(product.mpn || product.sku ? ["part number", "part no", "mpn", "sku"] : []),
    ...(altPartNumbers.length > 0 ? ["alternate part numbers"] : []),
    ...(compatibleText ? ["compatible with", "compatible systems", "compatibility"] : []),
  ])
  const seenKeys = new Set<string>()
  for (const [key, value] of Object.entries(specs)) {
    const nk = key.trim().toLowerCase()
    const sv = String(value ?? "").trim()
    if (!sv || isPlaceholderBrand(sv) || reservedKeys.has(nk) || seenKeys.has(nk)) continue
    seenKeys.add(nk)
    specRows.push({ label: key, value: sv })
  }

  const validReviews = Array.isArray(product.reviews)
    ? product.reviews.filter((r: any) => r && r.isVerified === true && Number(r.rating) > 0)
    : []

  const tabs: Array<{ id: TabId; label: string }> = [
    { id: "specs", label: "Product Specification" },
    { id: "description", label: "Description" },
    { id: "shipping", label: "Packaging & Shipping" },
    ...(productFaqs.length > 0 ? [{ id: "faq" as TabId, label: "FAQ" }] : []),
    ...(displayImages.length > 1 ? [{ id: "photos" as TabId, label: `Photos (${displayImages.length})` }] : []),
  ]

  const whatsappUrl = `https://wa.me/919376502550?text=${encodeURIComponent(
    `Hello, please share price & availability for: ${product.title}${
      partNumberValue ? ` (${partNumberValue})` : ""
    }`
  )}`

  const partCodeKey = `${slug} ${product.modelNumber || ""}`.toLowerCase()
  const kongsbergHubLinks = [
    {
      show: /rcu[-_\s]?502|330924/.test(partCodeKey),
      href: "/kongsberg-rcu-controllers",
      label: "Kongsberg RCU Controllers",
    },
    {
      show: /rmp[-_\s]?420|rdior[-_\s]?420|rtb[-_\s]?420|306712|306713|326843/.test(partCodeKey),
      href: "/kongsberg-rio-420-modules",
      label: "Kongsberg RIO 420 Modules",
    },
    {
      show: /rhub[-_\s]?200|rser[-_\s]?200|603442|603444/.test(partCodeKey),
      href: "/kongsberg-rio200-modules",
      label: "Kongsberg RIO200 Modules",
    },
  ].filter((item) => item.show)

  const handleShare = () => {
    if (typeof window === "undefined") return
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-background pt-[82px] sm:pt-[94px] lg:pt-[122px] pb-24 lg:pb-14 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4">
        {/* 1. Single Clean Breadcrumb Row */}
        <div className="flex items-center justify-between gap-3 py-3 border-b border-border/80 min-w-0">
          <Breadcrumbs
            items={[
              { label: "Products", href: "/products" },
              ...(product.category
                ? [
                    {
                      label: product.category.name,
                      href: `/products/${getCategorySlug(product.category)}`,
                    },
                  ]
                : []),
              { label: product.title, href: `/product/${getProductSlug(product) || slug}` },
            ]}
          />
          <Link
            href={backHref}
            className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-primary transition-colors shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>
        </div>

        {/* 2. Clean Above-the-Fold Buy Box */}
        <section className="bg-white rounded-2xl border border-border marine-shadow p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
            {/* Left: Product Gallery or Photos on Request */}
            <div className="lg:col-span-5 space-y-2.5 min-w-0">
              {hasUploadedImages ? (
                <div
                  onClick={() =>
                    setLightboxImage(displayImages[selectedImageIndex] || displayImages[0])
                  }
                  className="relative aspect-[4/3] sm:aspect-square bg-background rounded-xl border border-border overflow-hidden cursor-zoom-in group flex items-center justify-center"
                >
                  <Image
                    src={displayImages[selectedImageIndex] || displayImages[0]}
                    alt={getProductAngleAlt(product, selectedImageIndex)}
                    title={getProductAngleAlt(product, selectedImageIndex)}
                    fill
                    unoptimized
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-contain p-3 sm:p-4 group-hover:scale-[1.03] transition-transform duration-300"
                    priority
                  />

                  {totalImages > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          handlePrevImage()
                        }}
                        aria-label="Previous photo"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 hover:bg-white text-primary shadow-md flex items-center justify-center opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleNextImage()
                        }}
                        aria-label="Next photo"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 hover:bg-white text-primary shadow-md flex items-center justify-center opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <span className="absolute bottom-2.5 right-2.5 bg-primary-dark/75 text-white px-2.5 py-0.5 rounded-full text-[11px] font-semibold backdrop-blur-sm">
                        {selectedImageIndex + 1} / {totalImages}
                      </span>
                    </>
                  )}
                </div>
              ) : (
                <div className="aspect-[4/3] sm:aspect-square rounded-xl border border-dashed border-primary/25 bg-background/80 p-6 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div className="space-y-1 max-w-xs">
                    <p className="text-sm font-extrabold text-primary uppercase tracking-wider">
                      Photos Available on Request
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Ask for actual unit front, nameplate/revision label, and connector photos for{" "}
                      <strong className="text-primary">{partNumberValue || product.title}</strong> before ordering.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      trackConversion("whatsapp_click", {
                        location: "product_photo_request",
                        product: product.title,
                      })
                      window.open(whatsappUrl, "_blank", "noopener,noreferrer")
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Request Unit Photos</span>
                  </button>
                </div>
              )}

              {displayImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-0.5 no-scrollbar">
                  {displayImages.map((imgUrl: string, i: number) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelectedImageIndex(i)}
                      aria-label={`View photo ${i + 1}`}
                      className={`relative w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 rounded-lg overflow-hidden bg-background border-2 transition-all cursor-pointer ${
                        selectedImageIndex === i
                          ? "border-primary ring-2 ring-primary/15"
                          : "border-border hover:border-accent"
                      }`}
                    >
                      <Image
                        src={imgUrl}
                        alt={getProductAngleAlt(product, i)}
                        fill
                        unoptimized
                        sizes="72px"
                        className="object-contain p-1"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Focused Summary, Key Specs & Quote CTAs */}
            <div className="lg:col-span-7 flex flex-col min-w-0 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold min-w-0">
                  {matchedBrands.length > 0 ? (
                    <Link
                      href={`/brand/${matchedBrands[0].slug}`}
                      className="text-accent hover:underline uppercase tracking-wider"
                    >
                      {matchedBrands[0].name}
                    </Link>
                  ) : (
                    <span className="text-accent uppercase tracking-wider">
                      {product.category?.name || "Marine Part"}
                    </span>
                  )}
                  <span className="text-border">•</span>
                  <span className="text-primary-light">{conditionLabel}</span>
                </div>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground hover:text-primary transition-colors shrink-0 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{copied ? "Copied!" : "Share"}</span>
                </button>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-primary leading-tight tracking-tight break-words">
                {product.title}
              </h1>

              {/* Instant Key Facts Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 sm:p-4 rounded-xl bg-background border border-border">
                <div className="min-w-0">
                  <span className="block text-[11px] text-muted-foreground font-medium">Brand</span>
                  <span className="text-sm font-bold text-primary truncate block">
                    {brandLabel || "Marine OEM"}
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] text-muted-foreground font-medium">
                    Part / Model
                  </span>
                  <span className="text-sm font-bold text-primary font-mono break-all">
                    {partNumberValue || "On Request"}
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] text-muted-foreground font-medium">
                    Condition
                  </span>
                  <span className="text-sm font-bold text-primary">{conditionLabel}</span>
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] text-muted-foreground font-medium">
                    Dispatch
                  </span>
                  <span className="text-sm font-bold text-emerald-700">24 Hours</span>
                </div>
              </div>

              {product.summary && (
                <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed break-words">
                  {product.summary}
                </p>
              )}

              {/* Primary CTA Row */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-1">
                <div className="sm:col-span-6">
                  <OrderForm
                    productId={product._id}
                    productTitle={product.title}
                    partNumber={partQueryParam}
                    triggerLabel="Request Quote"
                    triggerClassName="w-full h-11 px-4 rounded-lg bg-primary hover:bg-primary-light text-white font-bold uppercase tracking-wider text-xs shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    trackConversion("whatsapp_click", {
                      location: "product_detail",
                      product: product.title,
                    })
                    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
                  }}
                  className="sm:col-span-3 h-11 rounded-lg bg-[#25D366] hover:bg-[#1da851] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </button>
                <a
                  href="mailto:sales@coronamarineparts.com"
                  onClick={() =>
                    trackConversion("email_click", {
                      location: "product_detail",
                      product: product.title,
                    })
                  }
                  className="sm:col-span-3 h-11 rounded-lg border border-border hover:border-primary text-primary font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-background transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>Email Quote</span>
                </a>
              </div>

              {/* Compact Trust & Independent Supplier Line */}
              <div className="space-y-2 pt-3 border-t border-border">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-primary">
                  <Link href="/warranty-and-testing" className="inline-flex items-center gap-1.5 hover:text-accent transition-colors">
                    <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                    Testing &amp; 30-Day Return
                  </Link>
                  <Link href="/shipping-and-export" className="inline-flex items-center gap-1.5 hover:text-accent transition-colors">
                    <Globe className="w-4 h-4 text-accent shrink-0" />
                    Shipping &amp; Worldwide Export
                  </Link>
                  <a
                    href="tel:+919376502550"
                    onClick={() =>
                      trackConversion("phone_click", {
                        location: "product_detail_trust",
                        product: product.title,
                      })
                    }
                    className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-accent shrink-0" />
                    +91 93765 02550
                  </a>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Corona Marine Parts is an independent supplier and is not an authorised{brandLabel ? ` ${brandLabel}` : " OEM"} distributor. Brand names and part numbers are used for identification only. Availability and written warranty terms are confirmed at the time of quote.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Competitor-Style Clean Tabbed Section (ALL panels remain in DOM for SEO crawling!) */}
        <section className="bg-white rounded-2xl border border-border marine-shadow p-4 sm:p-6">
          {/* Tab Buttons Row */}
          <div
            role="tablist"
            aria-label="Product information tabs"
            className="flex gap-2 overflow-x-auto pb-3 border-b border-border no-scrollbar"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-primary text-white shadow-sm ring-1 ring-accent/60"
                      : "bg-primary-light/12 text-primary hover:bg-primary-light/20"
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Tab Panels (hidden via CSS instead of unmounting so Google indexes everything) */}
          <div className="pt-5">
            {/* TAB 1: Product Specification (DEFAULT) */}
            <div
              role="tabpanel"
              id="panel-specs"
              aria-labelledby="tab-specs"
              className={activeTab === "specs" ? "block" : "hidden"}
            >
              <div className="rounded-xl border border-border overflow-hidden divide-y divide-border">
                {specRows.map((row, idx) => (
                  <div
                    key={`${row.label}-${idx}`}
                    className={`flex flex-col sm:grid sm:grid-cols-12 gap-0.5 sm:gap-4 px-4 py-3 text-sm ${
                      idx % 2 === 0 ? "bg-background/70" : "bg-white"
                    }`}
                  >
                    <span className="sm:col-span-4 text-xs sm:text-sm font-medium text-muted-foreground break-words">
                      {row.label}
                    </span>
                    <span
                      className={`sm:col-span-8 font-bold text-primary break-words ${
                        row.mono ? "font-mono text-xs sm:text-[13px] break-all" : ""
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
                {compatibleText && (
                  <div className="flex flex-col sm:grid sm:grid-cols-12 gap-0.5 sm:gap-4 px-4 py-3 text-sm bg-background/70">
                    <span className="sm:col-span-4 text-xs sm:text-sm font-medium text-muted-foreground">
                      Compatible With
                    </span>
                    <span className="sm:col-span-8 font-bold text-primary break-words">
                      {compatibleText}
                    </span>
                  </div>
                )}
                {altPartNumbers.length > 0 && (
                  <div className="flex flex-col sm:grid sm:grid-cols-12 gap-0.5 sm:gap-4 px-4 py-3 text-sm bg-white">
                    <span className="sm:col-span-4 text-xs sm:text-sm font-medium text-muted-foreground">
                      Alternate Part Numbers
                    </span>
                    <span className="sm:col-span-8 font-mono font-bold text-xs sm:text-[13px] text-primary break-all">
                      {altPartNumbers.join(" · ")}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* TAB 2: Description */}
            <div
              role="tabpanel"
              id="panel-description"
              aria-labelledby="tab-description"
              className={activeTab === "description" ? "block" : "hidden"}
            >
              <div className="space-y-4">
                <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed whitespace-pre-line break-words max-w-4xl">
                  {product.description || product.summary || `${product.title} supplied from Alang, Bhavnagar, India with worldwide export.`}
                </p>

                {(matchedBrands.length > 0 || matchedCategories.length > 0 || matchedGuides.length > 0) && (
                  <div className="pt-4 border-t border-border">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2.5">
                      Related Categories &amp; Guides
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {matchedBrands.map((b) => (
                        <Link
                          key={b.slug}
                          href={`/brand/${b.slug}`}
                          className="px-3 py-1.5 rounded-md bg-background border border-border text-xs font-semibold text-primary hover:border-primary hover:text-accent transition-colors"
                        >
                          All {b.name} Marine Spare Parts
                        </Link>
                      ))}
                      {kongsbergHubLinks.map((hub) => (
                        <Link
                          key={hub.href}
                          href={hub.href}
                          className="px-3 py-1.5 rounded-md bg-background border border-border text-xs font-semibold text-primary hover:border-primary hover:text-accent transition-colors"
                        >
                          {hub.label}
                        </Link>
                      ))}
                      {matchedCategories.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/products/${cat.slug}`}
                          className="px-3 py-1.5 rounded-md bg-background border border-border text-xs font-semibold text-primary hover:border-primary hover:text-accent transition-colors"
                        >
                          {cat.name}
                        </Link>
                      ))}
                      {matchedCategories.some(
                        (cat) =>
                          cat.slug === "engine-room-automation-system" ||
                          cat.slug === "marine-automation"
                      ) && (
                        <Link
                          href="/engine-room-automation-solutions"
                          className="px-3 py-1.5 rounded-md bg-background border border-border text-xs font-semibold text-primary hover:border-primary hover:text-accent transition-colors"
                        >
                          Engine Room Automation Solutions
                        </Link>
                      )}
                      {matchedCategories.some(
                        (cat) =>
                          cat.slug === "marine-fire-alarm-system" ||
                          cat.slug === "fire-detection-spares"
                      ) && (
                        <Link
                          href="/marine-fire-alarm-panel"
                          className="px-3 py-1.5 rounded-md bg-background border border-border text-xs font-semibold text-primary hover:border-primary hover:text-accent transition-colors"
                        >
                          Marine Fire Alarm Panel Guide
                        </Link>
                      )}
                      {matchedGuides.map((guide) => (
                        <Link
                          key={guide.slug}
                          href={`/blog/${guide.slug}`}
                          className="px-3 py-1.5 rounded-md bg-background border border-border text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
                        >
                          {guide.shortLabel || guide.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* TAB 3: Packaging & Shipping */}
            <div
              role="tabpanel"
              id="panel-shipping"
              aria-labelledby="tab-shipping"
              className={activeTab === "shipping" ? "block" : "hidden"}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-background border border-border space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-primary text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    Pre-Dispatch Verification
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Front panel, nameplate/part number label, terminals, and packed parcel photos are shared before courier handover.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-background border border-border space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-primary text-sm">
                    <Clock className="w-4 h-4 text-accent shrink-0" />
                    24-Hour Dispatch &amp; ESD Packing
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    In-stock electronics are sealed in anti-static ESD export packaging and dispatched within 24 hours via DHL, FedEx, air, or sea freight.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-background border border-border space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-primary text-sm">
                    <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                    30-Day Return Guarantee
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Defective, DOA, or mismatched units are covered under our 30-day return &amp; replacement policy (terms confirmed on quotation).
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-5 mt-4 text-xs font-bold">
                <Link
                  href="/warranty-and-testing"
                  className="text-primary hover:text-accent underline underline-offset-4"
                >
                  Read Testing &amp; Warranty Policy →
                </Link>
                <Link
                  href="/shipping-and-export"
                  className="text-primary hover:text-accent underline underline-offset-4"
                >
                  Read Shipping &amp; Export Guide →
                </Link>
              </div>
            </div>

            {/* TAB 4: FAQ */}
            {productFaqs.length > 0 && (
              <div
                role="tabpanel"
                id="panel-faq"
                aria-labelledby="tab-faq"
                className={activeTab === "faq" ? "block" : "hidden"}
              >
                <div className="divide-y divide-border rounded-xl border border-border overflow-hidden">
                  {productFaqs.map((faq, idx) => {
                    const isOpen = openFaq === idx
                    return (
                      <div key={faq.question} className="bg-white">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left hover:bg-background/60 transition-colors cursor-pointer"
                        >
                          <span className="text-sm font-bold text-primary leading-snug">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-accent shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-3.5 text-sm text-muted-foreground leading-relaxed bg-background/40 pt-1">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* TAB 5: More Photos */}
            {displayImages.length > 1 && (
              <div
                role="tabpanel"
                id="panel-photos"
                aria-labelledby="tab-photos"
                className={activeTab === "photos" ? "block" : "hidden"}
              >
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {displayImages.map((imgUrl: string, idx: number) => (
                    <figure
                      key={idx}
                      onClick={() => {
                        setSelectedImageIndex(idx)
                        setLightboxImage(imgUrl)
                      }}
                      className="rounded-xl border border-border hover:border-primary overflow-hidden cursor-zoom-in bg-background transition-colors"
                    >
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={imgUrl}
                          alt={getProductAngleAlt(product, idx)}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 50vw, 25vw"
                          className="object-contain p-2"
                        />
                      </div>
                      <figcaption className="px-2.5 py-1.5 border-t border-border bg-white text-[11px] font-semibold text-primary capitalize truncate">
                        {getProductAngleLabel(idx)}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Verified Reviews (only rendered when real reviews exist) */}
        {validReviews.length > 0 && (
          <section className="bg-white rounded-2xl border border-border p-4 sm:p-6 marine-shadow">
            <h2 className="text-base sm:text-lg font-extrabold text-primary mb-3">
              Customer Reviews ({validReviews.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {validReviews.map((rev: any, i: number) => (
                <div key={i} className="p-4 rounded-xl bg-background border border-border">
                  <div className="flex text-accent mb-1.5">
                    {[...Array(5)].map((_, star) => (
                      <span key={star}>{star < rev.rating ? "★" : "☆"}</span>
                    ))}
                  </div>
                  {rev.comment && (
                    <p className="text-sm text-primary mb-1.5 leading-relaxed">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  )}
                  <p className="text-xs font-semibold text-muted-foreground">
                    — {rev.userName || "Verified Buyer"}
                    {rev.date ? `, ${new Date(rev.date).toLocaleDateString()}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Similar Products */}
        {relatedProducts.length > 0 && (
          <section className="pt-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-primary mb-4">
              Similar Products
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel._id} product={rel} tone="light" />
              ))}
            </div>
          </section>
        )}

        {/* 5. Bottom Conversion & Visible Internal Links Strip */}
        <section className="bg-primary-dark text-white rounded-2xl p-6 sm:p-8 shadow-lg space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-extrabold">
                Need Availability &amp; Photos for {product.title}?
              </h2>
              <p className="text-xs sm:text-sm text-white/75 max-w-2xl">
                Confirm unit condition, hardware revision, and export shipping terms from Bhavnagar, India. Availability is confirmed at the time of quote.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <OrderForm
                productId={product._id}
                productTitle={product.title}
                partNumber={partQueryParam}
                triggerLabel="Request Quote"
                triggerClassName="px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-dark text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              />
              <button
                type="button"
                onClick={() => {
                  trackConversion("whatsapp_click", {
                    location: "product_bottom_bar",
                    product: product.title,
                  })
                  window.open(whatsappUrl, "_blank", "noopener,noreferrer")
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1da851] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp +91 93765 02550</span>
              </button>
              <a
                href="mailto:sales@coronamarineparts.com"
                onClick={() =>
                  trackConversion("email_click", {
                    location: "product_bottom_bar",
                    product: product.title,
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>sales@coronamarineparts.com</span>
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-white/15 flex flex-wrap gap-2">
            {matchedBrands.map((b) => (
              <Link
                key={`bottom-brand-${b.slug}`}
                href={`/brand/${b.slug}`}
                className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
              >
                All {b.name} Marine Spare Parts
              </Link>
            ))}
            {kongsbergHubLinks.map((hub) => (
              <Link
                key={`bottom-hub-${hub.href}`}
                href={hub.href}
                className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
              >
                {hub.label}
              </Link>
            ))}
            {matchedGuides.map((g) => (
              <Link
                key={`bottom-guide-${g.slug}`}
                href={`/blog/${g.slug}`}
                className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold text-accent-soft transition-colors"
              >
                {g.shortLabel || g.title}
              </Link>
            ))}
            <Link
              href="/warranty-and-testing"
              className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold text-white/85 transition-colors"
            >
              Testing &amp; Warranty
            </Link>
            <Link
              href="/shipping-and-export"
              className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold text-white/85 transition-colors"
            >
              Shipping &amp; Export
            </Link>
          </div>
        </section>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-border px-3 py-2.5 shadow-[0_-8px_24px_rgba(7,24,43,0.12)]">
        <div className="flex items-center gap-2 max-w-lg mx-auto">
          <a
            href="tel:+919376502550"
            onClick={() =>
              trackConversion("phone_click", {
                location: "product_mobile_bar",
                product: product.title,
              })
            }
            aria-label="Call Corona Marine Parts"
            className="w-11 h-11 shrink-0 rounded-lg border border-border text-primary flex items-center justify-center hover:bg-background transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              trackConversion("whatsapp_click", {
                location: "product_mobile_bar",
                product: product.title,
              })
              window.open(whatsappUrl, "_blank", "noopener,noreferrer")
            }}
            aria-label="WhatsApp inquiry"
            className="w-11 h-11 shrink-0 rounded-lg bg-[#25D366] text-white flex items-center justify-center hover:bg-[#1da851] transition-colors cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <OrderForm
              productId={product._id}
              productTitle={product.title}
              partNumber={partQueryParam}
              triggerLabel="Request Quote"
              triggerClassName="w-full h-11 px-4 rounded-lg bg-primary hover:bg-primary-light text-white font-bold uppercase tracking-wider text-xs shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[1050] bg-primary-dark/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            aria-label="Close image preview"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors z-50 cursor-pointer"
            onClick={() => setLightboxImage(null)}
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="relative max-w-5xl max-h-[86vh] w-full h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxImage}
              alt={getProductAngleAlt(product, selectedImageIndex)}
              fill
              unoptimized
              className="object-contain"
            />
          </div>
        </div>
      )}
    </main>
  )
}
