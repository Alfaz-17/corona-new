"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, ChevronDown, Phone, Mail, ShieldCheck, Cpu, Globe, X } from "lucide-react"
import api from "@/lib/api"
import { MarineLoader } from "@/components/common/marine-loader"
import { OrderForm } from "@/components/order-form"
import { motion } from "framer-motion"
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
import { brandToSlug, formatBrandDisplayName, getCategorySlug, getProductSlug } from "@/lib/utils"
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
  slug: string;
  initialProduct?: any;
  initialRelatedProducts?: any[];
  initialRelatedCategories?: Array<{ slug: string; name: string }>;
  initialRelatedBrands?: Array<{ slug: string; name: string }>;
  initialRelatedGuides?: Array<{ slug: string; title: string; shortLabel?: string }>;
}) {
  const [product, setProduct] = useState<any>(initialProduct || null)
  const [relatedProducts, setRelatedProducts] = useState<any[]>(initialRelatedProducts || [])
  const [loading, setLoading] = useState(!initialProduct)
  const [openAccordion, setOpenAccordion] = useState<string | null>("details")
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  useEffect(() => {
    if (initialProduct) return;
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/products/${slug}`);
        setProduct(data);

        // Fetch related products
        if (data?.category?._id) {
          const relatedRes = await api.get(
            `/products?category=${data.category._id}`
          );
          const related = relatedRes.data
            .filter((p: any) => p._id !== data._id)
            .slice(0, 4);
          setRelatedProducts(related);
        }
      } catch (err) {
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchProduct();
  }, [slug, initialProduct]);

  // SEO URL Redirect/Cleanup
  useEffect(() => {
    if (product && product.slug && slug === product._id) {
      // If we are on an ID-based URL but have a slug, update the browser URL without reloading
      const newPath = `/product/${product.slug}`;
      window.history.replaceState({ ...window.history.state, as: newPath, url: newPath }, '', newPath);
    }
  }, [product, slug]);

  if (loading && !product) return <MarineLoader />;
  if (!product) return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6">
      <h2 className="text-3xl font-bold text-primary">System Not Found</h2>
      <Link href="/products" className="px-8 py-3 bg-accent text-white font-bold uppercase tracking-widest">Return to Inventory</Link>
    </div>
  );

  const accordionItems = [
    { id: "details", title: "Technical Specifications", content: "Built to withstand extreme maritime conditions, this component features high-grade corrosion resistance and is fully compliant with international shipping standards." },
    { id: "shipping", title: "Logistics & Delivery", content: "Sourced directly from the Alang ship breaking yard, this part is used, inspected, and ready for global dispatch. We offer worldwide shipping via premium freight partners." }
  ];

  // Navigation functions
  const rawImages = getProductRawImages(product);
  const allSeoImages = rawImages.map((rawUrl, idx) => getProductSeoImageUrl(product, idx) || rawUrl);
  const displayImages = allSeoImages.length > 0 ? allSeoImages : [product.image || "/placeholder.svg"];
  const totalImages = displayImages.length;
  
  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
  };
  
  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
  };

  const brandLabel = getPrimaryBrandLabel(product);
  const validReviews = Array.isArray(product.reviews)
    ? product.reviews.filter((r: any) => r && r.isVerified === true && Number(r.rating) > 0)
    : [];
  const conditionLabel =
    product.condition === 'new'
      ? 'Brand New'
      : product.condition === 'unused'
        ? 'Unused Surplus'
        : 'Used';
  const conditionFaqLabel =
    product.condition === 'new'
      ? 'New'
      : product.condition === 'unused'
        ? 'Unused'
        : 'Used';
  const customFaqs = Array.isArray(product.faq)
    ? product.faq
        .filter((f: any) => f && f.question?.trim() && f.answer?.trim())
        .map((f: any) => ({ question: f.question.trim(), answer: f.answer.trim() }))
    : [];
  const productFaqs =
    customFaqs.length > 0
      ? customFaqs
      : getProductFaqs(
          product.title,
          product.category?.name || 'Marine Equipment',
          conditionFaqLabel
        );

  return (
    <main className="min-h-screen pb-20 pt-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12">
        {/* Breadcrumb */}
        <Breadcrumbs 
          items={[
            { label: 'Inventory', href: '/products' },
            ...(product.category ? [{
              label: product.category.name,
              href: `/products/${getCategorySlug(product.category)}`
            }] : []),
            { label: product.title, href: `/product/${getProductSlug(product) || slug}` }
          ]} 
        />

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Main Image Container with Slider */}
          <motion.div 
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Main Display Image */}
            <div 
              className="relative aspect-square bg-muted overflow-hidden border border-border shadow-2xl cursor-pointer group"
              onClick={() => {
                setLightboxImage(displayImages[selectedImageIndex] || displayImages[0]);
              }}
            >
              <Image
                src={displayImages[selectedImageIndex] || displayImages[0]}
                alt={getProductAngleAlt(product, selectedImageIndex)}
                title={getProductAngleAlt(product, selectedImageIndex)}
                fill
                unoptimized
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                priority
              />
              <div className="absolute top-4 right-4 bg-accent text-white px-4 py-1 text-xs font-bold uppercase tracking-widest">
                {product.category?.name || "General"}
              </div>
              
              {/* Navigation Arrows */}
              {totalImages > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevImage();
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary p-3 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextImage();
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary p-3 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
              
              {/* Image Counter */}
              <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
                {selectedImageIndex + 1} / {totalImages}
              </div>
            </div>
            
            {/* Thumbnail Gallery Slider */}
            <div 
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 gallery-scroll" 
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <style jsx global>{`
                .gallery-scroll::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              
              {/* Thumbnail Gallery Slider */}
              {displayImages.map((imgUrl: string, i: number) => {
                const angleAlt = getProductAngleAlt(product, i);
                return (
                <div 
                  key={i} 
                  className={`w-28 h-28 flex-shrink-0 relative overflow-hidden border-2 rounded-lg snap-start cursor-pointer transition-all ${ 
                    selectedImageIndex === i 
                      ? 'border-accent ring-2 ring-accent ring-offset-2' 
                      : 'border-border hover:border-accent'
                  }`}
                  onClick={() => setSelectedImageIndex(i)}
                >
                  <Image 
                    src={imgUrl} 
                    alt={angleAlt}
                    title={angleAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover hover:scale-110 transition-transform duration-300" 
                  />
                </div>
                );
              })}
            </div>
          </motion.div>

          {/* Product Specs & CTA */}
          <motion.div 
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-10 lg:pt-8">
              <span className="text-accent tracking-[0.3em] uppercase text-xs font-bold mb-4 block">{conditionLabel}</span>
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-5 leading-tight uppercase tracking-tight">
                {product.title}
              </h1>

              {/* Key Unit Facts Strip (Brand, Model, Part Number, Condition, Availability) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6 p-4 bg-muted/20 border border-border text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">Condition</span>
                  <span className="font-bold text-primary">{conditionLabel}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">Brand</span>
                  {(() => {
                    const matchedBrands =
                      Array.isArray(initialRelatedBrands) && initialRelatedBrands.length > 0
                        ? initialRelatedBrands
                        : getProductBrandLinks(product);
                    if (matchedBrands.length === 0) {
                      return <span className="font-semibold text-primary">Supplied on Quote</span>;
                    }
                    return (
                      <span className="font-bold text-primary">
                        {matchedBrands.map((b, bIdx) => (
                          <span key={b.slug}>
                            {bIdx > 0 ? " / " : ""}
                            <Link href={`/brand/${b.slug}`} className="hover:text-accent underline-offset-2 hover:underline">
                              {b.name}
                            </Link>
                          </span>
                        ))}
                      </span>
                    );
                  })()}
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">Model / Part No.</span>
                  <span className="font-bold text-primary">
                    {[product.modelNumber, product.mpn || product.sku].filter(Boolean).join(' / ') || 'Confirm via Nameplate'}
                  </span>
                </div>
              </div>

              {product.summary && (
                <p className="text-sm font-semibold text-primary mb-4">
                  {product.summary}
                </p>
              )}

              {Array.isArray(product.alternatePartNumbers) && product.alternatePartNumbers.length > 0 && (
                <div className="mb-4 p-3 bg-muted/20 border border-border text-xs text-primary">
                  <strong className="uppercase tracking-wider mr-1.5">Alternate Part Numbers:</strong>
                  <span className="font-mono">{product.alternatePartNumbers.join(' · ')}</span>
                </div>
              )}

              {(product.compatibleWith || product.specifications?.['Compatible Systems'] || product.specifications?.['Compatibility']) && (
                <div className="mb-6 p-3.5 bg-primary/5 border-l-4 border-accent text-xs text-primary">
                  <strong className="uppercase tracking-wider mr-1.5">Compatible With:</strong>
                  <span>
                    {product.compatibleWith || product.specifications?.['Compatible Systems'] || product.specifications?.['Compatibility']}
                  </span>
                </div>
              )}

              <p
                className={`leading-relaxed mb-8 border-l-4 border-accent pl-6 whitespace-pre-line ${
                  /what it is:/i.test(product.description || '')
                    ? 'text-sm md:text-base text-primary/90 font-normal space-y-2'
                    : 'text-lg text-muted-foreground italic'
                }`}
              >
                {product.description}
              </p>

              {/* Tags & Direct Internal Hub Links */}
              {(() => {
                const matchedCategories =
                  Array.isArray(initialRelatedCategories) && initialRelatedCategories.length > 0
                    ? initialRelatedCategories
                    : getRelevantCategoriesForProduct(product, 5);
                const matchedBrands =
                  Array.isArray(initialRelatedBrands) && initialRelatedBrands.length > 0
                    ? initialRelatedBrands
                    : getProductBrandLinks(product);
                const matchedGuides =
                  Array.isArray(initialRelatedGuides) && initialRelatedGuides.length > 0
                    ? initialRelatedGuides
                    : getRelevantGuidesForProduct(product);
                return (
                  <div className="flex flex-wrap gap-2 mb-8">
                    {matchedCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/products/${cat.slug}`}
                        className="px-3 py-1 bg-muted text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-colors"
                      >
                        {cat.name} &rarr;
                      </Link>
                    ))}
                    {matchedBrands.map((b) => (
                      <Link
                        key={b.slug}
                        href={`/brand/${b.slug}`}
                        className="px-3 py-1 bg-muted text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-colors"
                      >
                        More {b.name} Spares &rarr;
                      </Link>
                    ))}
                    {matchedGuides.map((guide) => (
                      <Link
                        key={guide.slug}
                        href={`/blog/${guide.slug}`}
                        className="px-3 py-1 bg-muted text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-colors"
                      >
                        {guide.shortLabel || guide.title} &rarr;
                      </Link>
                    ))}
                    <Link href="/warranty-and-testing" className="px-3 py-1 bg-muted text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-colors">
                      Inspection &amp; Warranty
                    </Link>
                  </div>
                );
              })()}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mb-10 pb-10 border-b border-border">
               <div className="text-center">
                  <ShieldCheck className="w-6 h-6 text-accent mx-auto mb-2" />
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">30-Day Return</span>
               </div>
               <div className="text-center">
                  <Cpu className="w-6 h-6 text-accent mx-auto mb-2" />
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">24h Dispatch</span>
               </div>
               <div className="text-center">
                  <Globe className="w-6 h-6 text-accent mx-auto mb-2" />
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Every-Port Export</span>
               </div>
            </div>

            {/* CTAs */}
            <div className="space-y-4 mb-12">
               <OrderForm
                 productId={product._id}
                 productTitle={product.title}
                 partNumber={[brandLabel, product.modelNumber, product.mpn || product.sku].filter(Boolean).join(' ') || product.title}
               />
               <div className="grid grid-cols-2 gap-4">
                  <a
                    href={`tel:+919376502550`}
                    onClick={() => trackConversion('phone_click', { location: 'product_detail', product: product.title })}
                    className="flex items-center justify-center gap-2 py-4 border border-primary text-primary font-bold uppercase text-[10px] tracking-widest hover:bg-primary hover:text-white transition-all"
                  >
                    <Phone className="w-4 h-4" /> Call Specialist
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      trackConversion('whatsapp_click', { location: 'product_detail', product: product.title });
                      window.open(
                        `https://wa.me/919376502550?text=${encodeURIComponent(`Please quote price, condition, and delivery for: ${product.title}${product.mpn || product.sku || product.modelNumber ? ` (${[product.modelNumber, product.mpn || product.sku].filter(Boolean).join(' / ')})` : ''}`)}`,
                        '_blank',
                        'noopener,noreferrer'
                      );
                    }}
                    className="flex items-center justify-center gap-2 py-4 border border-[#25D366] text-[#25D366] font-bold uppercase text-[10px] tracking-widest hover:bg-[#25D366] hover:text-white transition-all cursor-pointer"
                  >
                     <Phone className="w-4 h-4" /> WhatsApp Inquiry
                  </button>
               </div>
               <div className="text-center">
                 <Link
                   href={`/contact?part=${encodeURIComponent([brandLabel, product.modelNumber, product.mpn || product.sku].filter(Boolean).join(' ') || product.title)}`}
                   className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-accent underline underline-offset-4"
                 >
                   Or Send Full RFQ Form with Pre-Filled Part # &rarr;
                 </Link>
               </div>
            </div>

            {/* Social Sharing */}
            <div className="flex items-center gap-4 mb-12 border-t border-border pt-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Share:</span>
              <a href={`mailto:?subject=${encodeURIComponent(`Marine Spare Part: ${product.title}`)}&body=${encodeURIComponent(`${SITE_URL}/product/${slug}`)}`} className="p-2 hover:text-accent transition-colors"><Mail className="w-4 h-4" /></a>
              <button onClick={() => { navigator.clipboard.writeText(window.location.href); alert('Link copied!'); }} className="p-2 hover:text-accent transition-colors"><Globe className="w-4 h-4" /></button>
            </div>

            {/* Technical Specifications Table - Critical for SEO */}
            <div className="space-y-6">
              <h3 className="text-xs uppercase font-bold tracking-widest text-primary border-b border-border pb-4">Technical Specifications</h3>
              <div className="grid grid-cols-1 gap-1 border border-border">
                <div className="grid grid-cols-2 bg-muted/30 py-3 px-4 border-b border-border">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Condition</span>
                  <span className="text-[10px] uppercase font-bold text-primary">{conditionLabel}</span>
                </div>
                <div className="grid grid-cols-2 py-3 px-4 border-b border-border">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Sourcing</span>
                  <span className="text-[10px] uppercase font-bold text-primary">Alang Shipyard, India</span>
                </div>
                {brandLabel && (
                  <div className="grid grid-cols-2 bg-muted/30 py-3 px-4 border-b border-border">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">Manufacturer</span>
                    <span className="text-[10px] uppercase font-bold text-primary">{brandLabel}</span>
                  </div>
                )}
                {product.modelNumber && (
                  <div className="grid grid-cols-2 py-3 px-4 border-b border-border">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">Model</span>
                    <span className="text-[10px] uppercase font-bold text-primary">{product.modelNumber}</span>
                  </div>
                )}
                {(product.mpn || product.sku) && (
                  <div className="grid grid-cols-2 py-3 px-4 border-b border-border">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">Part Number (MPN / SKU)</span>
                    <span className="text-[10px] uppercase font-bold text-primary">{product.mpn || product.sku}</span>
                  </div>
                )}
                {Array.isArray(product.alternatePartNumbers) && product.alternatePartNumbers.length > 0 && (
                  <div className="grid grid-cols-2 py-3 px-4 border-b border-border bg-muted/30">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">Alternate Part Numbers</span>
                    <span className="text-[10px] font-mono font-bold text-primary">{product.alternatePartNumbers.join(', ')}</span>
                  </div>
                )}
                {product.compatibleWith && (
                  <div className="grid grid-cols-2 py-3 px-4 border-b border-border bg-muted/30">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">Compatible With</span>
                    <span className="text-[10px] uppercase font-bold text-primary">{product.compatibleWith}</span>
                  </div>
                )}
                {(() => {
                  const specs = product.specifications && typeof product.specifications === 'object' ? product.specifications : {};
                  const reservedKeys = new Set([
                    'condition',
                    'sourcing',
                    ...(brandLabel ? ['manufacturer', 'brand', 'maker'] : []),
                    ...(product.modelNumber ? ['model', 'model number', 'model no'] : []),
                    ...((product.mpn || product.sku) ? ['part number', 'part no', 'mpn', 'sku'] : []),
                    ...(Array.isArray(product.alternatePartNumbers) && product.alternatePartNumbers.length > 0 ? ['alternate part numbers'] : []),
                    ...(product.compatibleWith ? ['compatible with', 'compatible systems', 'compatibility'] : []),
                  ]);
                  const seenSpecKeys = new Set<string>();
                  const cleanedSpecs = Object.entries(specs).filter(([key, value]) => {
                    const normKey = key.trim().toLowerCase();
                    const strVal = String(value ?? '').trim();
                    if (!strVal || isPlaceholderBrand(strVal)) return false;
                    if (reservedKeys.has(normKey) || seenSpecKeys.has(normKey)) return false;
                    seenSpecKeys.add(normKey);
                    return true;
                  });
                  return cleanedSpecs.map(([key, value]: [string, any], idx) => (
                    <div key={key} className={`grid grid-cols-2 py-3 px-4 border-b border-border ${idx % 2 === 0 ? '' : 'bg-muted/30'}`}>
                      <span className="text-[10px] uppercase font-bold text-muted-foreground">{key}</span>
                      <span className="text-[10px] uppercase font-bold text-primary">{String(value)}</span>
                    </div>
                  ));
                })()}
              </div>

              {/* Testing, Warranty & Shipping Policy Strip */}
              <div className="mt-8 p-5 bg-muted/20 border border-border space-y-3 text-xs text-muted-foreground">
                <p>
                  <strong className="text-primary uppercase tracking-wider">30-Day Return &amp; Inspection:</strong>{" "}
                  Unit nameplate, terminals, and condition are verified prior to quotation, with clear front and label photos shared before
                  dispatch and our 30-day return &amp; replacement guarantee per order.{" "}
                  <Link href="/warranty-and-testing" className="text-primary underline hover:text-accent font-semibold">
                    30-Day Return &amp; Testing Policy
                  </Link>
                </p>
                <p>
                  <strong className="text-primary uppercase tracking-wider">Compatibility &amp; Technical Guides:</strong>{" "}
                  Send your existing nameplate or board revision photo for pre-order fit checks. Electronic units ship in anti-static ESD protective packaging.{" "}
                  {(Array.isArray(initialRelatedGuides) && initialRelatedGuides.length > 0
                    ? initialRelatedGuides
                    : getRelevantGuidesForProduct(product)
                  ).map((g, gIdx) => (
                    <span key={g.slug}>
                      {gIdx > 0 ? " · " : ""}
                      <Link href={`/blog/${g.slug}`} className="text-primary underline hover:text-accent font-semibold">
                        {g.title}
                      </Link>
                    </span>
                  ))}
                </p>
                <p>
                  <strong className="text-primary uppercase tracking-wider">24-Hour Dispatch to Every Port:</strong>{" "}
                  In-stock spares dispatch within 24 hours from Bhavnagar, Gujarat, India via air courier or freight to every major global marine port (Singapore, Dubai, Rotterdam, Piraeus, Houston &amp; Indian ports).{" "}
                  <Link href="/shipping-and-export" className="text-primary underline hover:text-accent font-semibold">
                    Shipping &amp; Every-Port Export
                  </Link>
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Size Inspection & Nameplate Gallery for Multi-Angle Google Image Indexing */}
        {displayImages.length > 1 && (
          <section className="mt-24 pt-16 border-t border-border">
            <div className="mb-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent block mb-2">
                Unit &amp; Nameplate Views
              </span>
              <h2 className="text-2xl font-bold text-primary uppercase tracking-widest">
                Inspection &amp; Detail Photos ({displayImages.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {displayImages.slice(1).map((imgUrl: string, offsetIdx: number) => {
                const idx = offsetIdx + 1;
                const angleAlt = getProductAngleAlt(product, idx);
                const angleLabel = getProductAngleLabel(idx);
                return (
                  <figure
                    key={idx}
                    onClick={() => {
                      setSelectedImageIndex(idx);
                      setLightboxImage(imgUrl);
                    }}
                    className="bg-white border border-border hover:border-accent transition-colors cursor-pointer group overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                      <Image
                        src={imgUrl}
                        alt={angleAlt}
                        title={angleAlt}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <figcaption className="p-4 border-t border-border text-xs font-semibold text-primary">
                      {brandLabel ? `${brandLabel} · ` : ''}
                      {product.title} &mdash; <span className="text-accent">{angleLabel}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        )}

        {/* Verified Customer Reviews (hidden until real reviews exist) */}
        {validReviews.length > 0 && (
          <div className="mt-40 pt-20 border-t border-border">
             <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <h2 className="text-2xl font-bold text-primary uppercase tracking-widest mb-2">Technical Reliability &amp; Reviews</h2>
                  <div className="flex items-center gap-4">
                     <div className="flex text-accent">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-xl">
                            {i < Math.round(validReviews.reduce((acc: number, r: any) => acc + Number(r.rating), 0) / validReviews.length) ? '★' : '☆'}
                          </span>
                        ))}
                     </div>
                     <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                       {validReviews.length} Verified Installations
                     </span>
                  </div>
                </div>
             </div>

             <div className="grid md:grid-cols-2 gap-8">
                {validReviews.map((rev: any, i: number) => (
                  <div key={i} className="p-8 bg-muted/20 border border-border">
                    <div className="flex text-accent mb-4">
                      {[...Array(5)].map((_, star) => (
                        <span key={star}>{star < rev.rating ? '★' : '☆'}</span>
                      ))}
                    </div>
                    {rev.comment && <p className="text-sm italic text-primary mb-4 leading-relaxed">"{rev.comment}"</p>}
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      - {rev.userName || 'Verified Buyer'}{rev.date ? `, ${new Date(rev.date).toLocaleDateString()}` : ''}
                    </p>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* Visible Product FAQs matching FAQPage JSON-LD */}
        <FaqSection
          compact
          faqs={productFaqs}
          eyebrow="Product FAQs"
          heading={`Questions About ${product.title}`}
        />

        {/* Similar Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-40">
            <h2 className="text-2xl font-bold text-primary mb-12 uppercase tracking-widest border-b border-border pb-6">Similar &amp; Compatible Marine Spares</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => {
                const relBrand = getPrimaryBrandLabel(rel);
                const relCode = rel.mpn || rel.modelNumber || rel.sku;
                return (
                <Link key={rel._id} href={`/product/${getProductSlug(rel)}`} className="group relative overflow-hidden bg-white border border-border hover:border-accent transition-colors">
                   <div className="aspect-[4/3] relative">
                      <Image src={getProductSeoImageUrl(rel, 0) || rel.image} alt={getProductAngleAlt(rel, 0)} title={getProductAngleAlt(rel, 0)} fill unoptimized sizes="(max-width: 768px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                   </div>
                   <div className="p-4 border-t border-border">
                      {(relBrand || relCode) && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-accent block truncate mb-1">
                          {[relBrand, relCode].filter(Boolean).join(' · ')}
                        </span>
                      )}
                      <h3 className="text-xs font-bold text-primary uppercase truncate group-hover:text-accent transition-colors">{rel.title}</h3>
                   </div>
                </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-accent transition-colors z-50"
            onClick={() => setLightboxImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div className="relative max-w-5xl max-h-[90vh] w-full h-full" onClick={(e) => e.stopPropagation()}>
            <Image
              src={lightboxImage}
              alt={getProductAngleAlt(product, selectedImageIndex)}
              fill
              unoptimized
              className="object-contain"
            />
          </div>
        </motion.div>
      )}
    </main>
  );
}
