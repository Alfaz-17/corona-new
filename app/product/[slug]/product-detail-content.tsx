"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Phone, Mail, ShieldCheck, Cpu, Globe, X, MessageCircle } from "lucide-react"
import api from "@/lib/api"
import { MarineLoader } from "@/components/common/marine-loader"
import { PageHero } from "@/components/common/page-hero"
import { OrderForm } from "@/components/order-form"
import { ProductCard } from "@/components/product-card"
import Breadcrumbs from "@/components/seo/breadcrumbs"
import { FaqSection } from "@/components/boty/faq-section"
import { getProductFaqs } from "@/lib/seo-faqs"
import {
  getPrimaryBrandLabel,
  getProductAngleAlt,
  getProductAngleLabel,
  getProductBrandLinks,
  getProductRawImages,
  getProductSeoImageUrl,
  isPlaceholderBrand,
  SITE_URL,
} from "@/lib/site-config"
import { trackConversion } from "@/lib/analytics"
import { getCategorySlug, getProductSlug } from "@/lib/utils"
import { getRelevantCategoriesForProduct } from "@/lib/category-seo"
import { getRelevantGuidesForProduct } from "@/lib/editorial-guides"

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
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-5 pt-28 px-5">
        <h2 className="text-3xl font-extrabold text-primary">System Not Found</h2>
        <Link
          href="/products"
          className="px-7 py-3 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary-light transition-colors"
        >
          Return to Inventory
        </Link>
      </div>
    )
  }

  const rawImages = getProductRawImages(product)
  const allSeoImages = rawImages.map((rawUrl, idx) => getProductSeoImageUrl(product, idx) || rawUrl)
  const displayImages = allSeoImages.length > 0 ? allSeoImages : [product.image || "/placeholder.svg"]
  const totalImages = displayImages.length

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1))
  }
  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1))
  }

  const brandLabel = getPrimaryBrandLabel(product)
  const validReviews = Array.isArray(product.reviews)
    ? product.reviews.filter((r: any) => r && r.isVerified === true && Number(r.rating) > 0)
    : []
  const conditionLabel =
    product.condition === "new"
      ? "Brand New"
      : product.condition === "unused"
        ? "Unused Surplus"
        : "Used"
  const conditionFaqLabel =
    product.condition === "new"
      ? "New"
      : product.condition === "unused"
        ? "Unused"
        : "Used"
  const customFaqs = Array.isArray(product.faq)
    ? product.faq
        .filter((f: any) => f && f.question?.trim() && f.answer?.trim())
        .map((f: any) => ({ question: f.question.trim(), answer: f.answer.trim() }))
    : []
  const productFaqs =
    customFaqs.length > 0
      ? customFaqs
      : getProductFaqs(
          product.title,
          product.category?.name || "Marine Equipment",
          conditionFaqLabel
        )

  const matchedCategories =
    Array.isArray(initialRelatedCategories) && initialRelatedCategories.length > 0
      ? initialRelatedCategories
      : getRelevantCategoriesForProduct(product, 5)
  const matchedBrands =
    Array.isArray(initialRelatedBrands) && initialRelatedBrands.length > 0
      ? initialRelatedBrands
      : getProductBrandLinks(product)
  const matchedGuides =
    Array.isArray(initialRelatedGuides) && initialRelatedGuides.length > 0
      ? initialRelatedGuides
      : getRelevantGuidesForProduct(product)

  const partQueryParam =
    [brandLabel, product.modelNumber, product.mpn || product.sku].filter(Boolean).join(" ") ||
    product.title

  const backHref = product.category ? `/products/${getCategorySlug(product.category)}` : "/products"
  const backLabel = product.category?.name ? `Back to ${product.category.name}` : "Back to Products"

  return (
    <main className="min-h-screen bg-white pb-20">
      <PageHero
        title={product.title}
        image={displayImages[0] || "/hero-bg.webp"}
        compact
        headingComponent="div"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-8 md:pt-12">
        {/* Breadcrumbs + Back Pill Bar (Aarfa-marine signature) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-8 border-b border-border">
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
            className="inline-flex items-center gap-1.5 self-start sm:self-auto px-4 py-2 rounded-full border border-border text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-primary hover:bg-muted/60 transition-colors shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{backLabel}</span>
          </Link>
        </div>

        {/* Main 2-Column Showcase */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className="relative aspect-square bg-background rounded-2xl border border-border shadow-sm overflow-hidden cursor-pointer group flex items-center justify-center p-3 hover:border-primary/40 transition-colors"
              onClick={() => setLightboxImage(displayImages[selectedImageIndex] || displayImages[0])}
            >
              <Image
                src={displayImages[selectedImageIndex] || displayImages[0]}
                alt={getProductAngleAlt(product, selectedImageIndex)}
                title={getProductAngleAlt(product, selectedImageIndex)}
                fill
                unoptimized
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                priority
              />
              <span className="absolute top-4 left-4 bg-primary text-white px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-sm">
                {product.category?.name || "General"}
              </span>

              {totalImages > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handlePrevImage()
                    }}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary p-2.5 rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleNextImage()
                    }}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary p-2.5 rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <span className="absolute bottom-4 right-4 bg-primary-dark/75 text-white px-3 py-1 rounded-full text-[11px] font-bold backdrop-blur-sm">
                {selectedImageIndex + 1} / {totalImages}
              </span>
            </div>

            {displayImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                {displayImages.map((imgUrl: string, i: number) => {
                  const angleAlt = getProductAngleAlt(product, i)
                  return (
                    <button
                      type="button"
                      key={i}
                      onClick={() => setSelectedImageIndex(i)}
                      className={`relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-background border-2 transition-all cursor-pointer ${
                        selectedImageIndex === i
                          ? "border-primary ring-2 ring-primary/15"
                          : "border-border hover:border-accent"
                      }`}
                    >
                      <Image
                        src={imgUrl}
                        alt={angleAlt}
                        title={angleAlt}
                        fill
                        unoptimized
                        sizes="96px"
                        className="object-contain p-1.5"
                      />
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Right: Specs, CTAs & Verification Info */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent/15 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                {conditionLabel}
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary leading-tight tracking-tight mb-5">
                {product.title}
              </h1>

              {/* Key Unit Facts Card */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 sm:p-5 rounded-xl bg-background border border-border text-sm mb-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-0.5">
                    Condition
                  </span>
                  <span className="font-bold text-primary">{conditionLabel}</span>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-0.5">
                    Brand
                  </span>
                  {matchedBrands.length === 0 ? (
                    <span className="font-semibold text-primary">Supplied on Quote</span>
                  ) : (
                    <span className="font-bold text-primary">
                      {matchedBrands.map((b, bIdx) => (
                        <span key={b.slug}>
                          {bIdx > 0 ? " / " : ""}
                          <Link
                            href={`/brand/${b.slug}`}
                            className="hover:text-accent underline-offset-2 hover:underline"
                          >
                            {b.name}
                          </Link>
                        </span>
                      ))}
                    </span>
                  )}
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-0.5">
                    Model / Part No.
                  </span>
                  <span className="font-bold text-primary">
                    {[product.modelNumber, product.mpn || product.sku].filter(Boolean).join(" / ") ||
                      "Confirm via Nameplate"}
                  </span>
                </div>
              </div>

              {product.summary && (
                <p className="text-sm sm:text-base font-semibold text-primary mb-3">
                  {product.summary}
                </p>
              )}

              {Array.isArray(product.alternatePartNumbers) &&
                product.alternatePartNumbers.length > 0 && (
                  <div className="mb-3 p-3.5 rounded-lg bg-background border border-border text-xs text-primary">
                    <strong className="uppercase tracking-wider mr-1.5">
                      Alternate Part Numbers:
                    </strong>
                    <span className="font-mono">{product.alternatePartNumbers.join(" · ")}</span>
                  </div>
                )}

              {(product.compatibleWith ||
                product.specifications?.["Compatible Systems"] ||
                product.specifications?.["Compatibility"]) && (
                <div className="mb-4 p-4 rounded-lg bg-primary/5 border-l-4 border-accent text-xs sm:text-sm text-primary">
                  <strong className="mr-1.5">Compatible With:</strong>
                  <span>
                    {product.compatibleWith ||
                      product.specifications?.["Compatible Systems"] ||
                      product.specifications?.["Compatibility"]}
                  </span>
                </div>
              )}

              <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed whitespace-pre-line mb-5">
                {product.description}
              </p>

              {/* Tags / Internal Links */}
              <div className="flex flex-wrap gap-2">
                {matchedCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products/${cat.slug}`}
                    className="px-3 py-1 rounded-full bg-background border border-border text-xs font-semibold text-primary hover:border-primary hover:bg-primary hover:text-white transition-colors"
                  >
                    {cat.name} →
                  </Link>
                ))}
                {matchedBrands.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/brand/${b.slug}`}
                    className="px-3 py-1 rounded-full bg-background border border-border text-xs font-semibold text-primary hover:border-accent hover:text-accent transition-colors"
                  >
                    More {b.name} Spares →
                  </Link>
                ))}
                {matchedGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/blog/${guide.slug}`}
                    className="px-3 py-1 rounded-full bg-background border border-border text-xs font-semibold text-primary hover:border-primary transition-colors"
                  >
                    {guide.shortLabel || guide.title} →
                  </Link>
                ))}
              </div>
            </div>

            {/* Trust Badges Row */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-background border border-border">
              <div className="text-center">
                <ShieldCheck className="w-5 h-5 text-accent mx-auto mb-1" />
                <span className="text-[11px] font-bold text-primary">30-Day Return</span>
              </div>
              <div className="text-center border-x border-border">
                <Cpu className="w-5 h-5 text-accent mx-auto mb-1" />
                <span className="text-[11px] font-bold text-primary">24h Dispatch</span>
              </div>
              <div className="text-center">
                <Globe className="w-5 h-5 text-accent mx-auto mb-1" />
                <span className="text-[11px] font-bold text-primary">Every-Port Export</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <OrderForm
                productId={product._id}
                productTitle={product.title}
                partNumber={partQueryParam}
              />
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+919376502550"
                  onClick={() =>
                    trackConversion("phone_click", {
                      location: "product_detail",
                      product: product.title,
                    })
                  }
                  className="flex items-center justify-center gap-2 py-3 rounded-lg border-2 border-primary text-primary font-bold text-xs sm:text-sm hover:bg-primary hover:text-white transition-all"
                >
                  <Phone className="w-4 h-4" /> Call Specialist
                </a>
                <button
                  type="button"
                  onClick={() => {
                    trackConversion("whatsapp_click", {
                      location: "product_detail",
                      product: product.title,
                    })
                    window.open(
                      `https://wa.me/919376502550?text=${encodeURIComponent(`Please quote price, condition, and delivery for: ${product.title}${product.mpn || product.sku || product.modelNumber ? ` (${[product.modelNumber, product.mpn || product.sku].filter(Boolean).join(" / ")})` : ""}`)}`,
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }}
                  className="flex items-center justify-center gap-2 py-3 rounded-lg bg-[#25D366] hover:bg-[#1da851] text-white font-bold text-xs sm:text-sm transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Inquiry
                </button>
              </div>
              <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
                <Link
                  href={`/contact?part=${encodeURIComponent(partQueryParam)}`}
                  className="font-semibold hover:text-primary underline underline-offset-4"
                >
                  Or send full RFQ form with pre-filled Part # →
                </Link>
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:?subject=${encodeURIComponent(`Marine Spare Part: ${product.title}`)}&body=${encodeURIComponent(`${SITE_URL}/product/${slug}`)}`}
                    aria-label="Share by email"
                    className="p-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    aria-label="Copy page link"
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href)
                      alert("Link copied!")
                    }}
                    className="p-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                  >
                    <Globe className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications Table */}
        <section className="mt-14 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <h2 className="text-xl font-extrabold text-primary mb-4">
              Technical Specifications
            </h2>
            <div className="rounded-xl border border-border overflow-hidden shadow-sm">
              <table className="w-full text-sm text-left border-collapse">
                <tbody className="divide-y divide-border">
                  <tr className="bg-background">
                    <td className="py-3.5 px-5 font-semibold text-muted-foreground w-[42%]">Condition</td>
                    <td className="py-3.5 px-5 font-bold text-primary">{conditionLabel}</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="py-3.5 px-5 font-semibold text-muted-foreground">Sourcing</td>
                    <td className="py-3.5 px-5 font-bold text-primary">Alang Shipyard, Gujarat, India</td>
                  </tr>
                  {brandLabel && (
                    <tr className="bg-background">
                      <td className="py-3.5 px-5 font-semibold text-muted-foreground">Manufacturer</td>
                      <td className="py-3.5 px-5 font-bold text-primary">{brandLabel}</td>
                    </tr>
                  )}
                  {product.modelNumber && (
                    <tr className="bg-white">
                      <td className="py-3.5 px-5 font-semibold text-muted-foreground">Model</td>
                      <td className="py-3.5 px-5 font-bold text-primary">{product.modelNumber}</td>
                    </tr>
                  )}
                  {(product.mpn || product.sku) && (
                    <tr className="bg-background">
                      <td className="py-3.5 px-5 font-semibold text-muted-foreground">Part Number (MPN / SKU)</td>
                      <td className="py-3.5 px-5 font-mono font-bold text-primary">{product.mpn || product.sku}</td>
                    </tr>
                  )}
                  {Array.isArray(product.alternatePartNumbers) &&
                    product.alternatePartNumbers.length > 0 && (
                      <tr className="bg-white">
                        <td className="py-3.5 px-5 font-semibold text-muted-foreground">Alternate Part Numbers</td>
                        <td className="py-3.5 px-5 font-mono font-bold text-primary">
                          {product.alternatePartNumbers.join(", ")}
                        </td>
                      </tr>
                    )}
                  {product.compatibleWith && (
                    <tr className="bg-background">
                      <td className="py-3.5 px-5 font-semibold text-muted-foreground">Compatible With</td>
                      <td className="py-3.5 px-5 font-bold text-primary">{product.compatibleWith}</td>
                    </tr>
                  )}
                  {(() => {
                    const specs =
                      product.specifications && typeof product.specifications === "object"
                        ? product.specifications
                        : {}
                    const reservedKeys = new Set([
                      "condition",
                      "sourcing",
                      ...(brandLabel ? ["manufacturer", "brand", "maker"] : []),
                      ...(product.modelNumber ? ["model", "model number", "model no"] : []),
                      ...(product.mpn || product.sku ? ["part number", "part no", "mpn", "sku"] : []),
                      ...(Array.isArray(product.alternatePartNumbers) &&
                      product.alternatePartNumbers.length > 0
                        ? ["alternate part numbers"]
                        : []),
                      ...(product.compatibleWith
                        ? ["compatible with", "compatible systems", "compatibility"]
                        : []),
                    ])
                    const seenKeys = new Set<string>()
                    return Object.entries(specs)
                      .filter(([key, value]) => {
                        const nk = key.trim().toLowerCase()
                        const sv = String(value ?? "").trim()
                        if (!sv || isPlaceholderBrand(sv) || reservedKeys.has(nk) || seenKeys.has(nk))
                          return false
                        seenKeys.add(nk)
                        return true
                      })
                      .map(([key, value]: [string, any], idx) => (
                        <tr key={key} className={idx % 2 === 0 ? "bg-white" : "bg-background"}>
                          <td className="py-3.5 px-5 font-semibold text-muted-foreground">{key}</td>
                          <td className="py-3.5 px-5 font-bold text-primary">{String(value)}</td>
                        </tr>
                      ))
                  })()}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-xl font-extrabold text-primary mb-4">
              Inspection, Warranty &amp; Export
            </h2>
            <div className="rounded-xl bg-background border border-border p-6 space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-primary">30-Day Return &amp; Inspection:</strong> Unit nameplate, terminals, and condition are verified prior to quotation, with clear front and label photos shared before dispatch and our 30-day return &amp; replacement guarantee per order.{" "}
                <Link href="/warranty-and-testing" className="text-primary font-semibold underline hover:text-accent">
                  Testing &amp; Warranty Policy
                </Link>
              </p>
              <p>
                <strong className="text-primary">Compatibility &amp; Technical Guides:</strong> Send your existing nameplate or board revision photo for pre-order fit checks. Electronic units ship in anti-static ESD protective packaging.{" "}
                {matchedGuides.map((g, gIdx) => (
                  <span key={g.slug}>
                    {gIdx > 0 ? " · " : ""}
                    <Link href={`/blog/${g.slug}`} className="text-primary font-semibold underline hover:text-accent">
                      {g.title}
                    </Link>
                  </span>
                ))}
              </p>
              <p>
                <strong className="text-primary">24-Hour Dispatch to Every Port:</strong> In-stock spares dispatch within 24 hours from Bhavnagar, Gujarat, India via air courier or freight to every major global marine port.{" "}
                <Link href="/shipping-and-export" className="text-primary font-semibold underline hover:text-accent">
                  Shipping &amp; Export Guide
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* Inspection & Detail Gallery */}
        {displayImages.length > 1 && (
          <section className="mt-16 pt-12 border-t border-border">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent block mb-1.5">
              Unit &amp; Nameplate Views
            </span>
            <h2 className="text-2xl font-extrabold text-primary mb-6">
              Inspection &amp; Detail Photos ({displayImages.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {displayImages.slice(1).map((imgUrl: string, offsetIdx: number) => {
                const idx = offsetIdx + 1
                const angleAlt = getProductAngleAlt(product, idx)
                const angleLabel = getProductAngleLabel(idx)
                return (
                  <figure
                    key={idx}
                    onClick={() => {
                      setSelectedImageIndex(idx)
                      setLightboxImage(imgUrl)
                    }}
                    className="bg-white rounded-xl border border-border hover:border-primary overflow-hidden cursor-pointer group shadow-sm transition-all"
                  >
                    <div className="relative aspect-[4/3] bg-background overflow-hidden">
                      <Image
                        src={imgUrl}
                        alt={angleAlt}
                        title={angleAlt}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <figcaption className="px-4 py-3 border-t border-border text-xs font-semibold text-primary">
                      {brandLabel ? `${brandLabel} · ` : ""}
                      {product.title} — <span className="text-accent">{angleLabel}</span>
                    </figcaption>
                  </figure>
                )
              })}
            </div>
          </section>
        )}

        {/* Verified Reviews */}
        {validReviews.length > 0 && (
          <section className="mt-16 pt-12 border-t border-border">
            <h2 className="text-2xl font-extrabold text-primary mb-6">
              Verified Reviews ({validReviews.length})
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              {validReviews.map((rev: any, i: number) => (
                <div key={i} className="p-6 rounded-xl bg-background border border-border">
                  <div className="flex text-accent mb-3">
                    {[...Array(5)].map((_, star) => (
                      <span key={star}>{star < rev.rating ? "★" : "☆"}</span>
                    ))}
                  </div>
                  {rev.comment && (
                    <p className="text-sm text-primary mb-3 leading-relaxed">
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

        {/* Product FAQs */}
        <FaqSection
          compact
          faqs={productFaqs}
          eyebrow="Product FAQs"
          heading={`Questions About ${product.title}`}
        />

        {/* Similar Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-border">
            <h2 className="text-2xl font-extrabold text-primary mb-8">
              Similar &amp; Compatible Marine Spares
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel._id} product={rel} tone="light" />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[1050] bg-primary-dark/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors z-50 cursor-pointer"
            onClick={() => setLightboxImage(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="relative max-w-5xl max-h-[88vh] w-full h-full"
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
