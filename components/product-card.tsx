"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Camera } from "lucide-react"
import { getPrimaryBrandLabel, getProductAngleAlt, getProductSeoImageUrl } from "@/lib/site-config"
import { getProductSlug } from "@/lib/utils"

interface ProductCardProps {
  product: {
    _id: string
    slug?: string
    title: string
    description?: string
    summary?: string
    image?: string
    images?: string[]
    imageAlt?: string
    primaryKeyword?: string
    modelNumber?: string
    mpn?: string
    sku?: string
    brandName?: string
    brand?: {
      name: string
    }
    category?: {
      name: string
    }
  }
  tone?: "light" | "dark"
}

export function ProductCard({ product, tone = "light" }: ProductCardProps) {
  const isLight = tone === "light"
  const seoSrc = getProductSeoImageUrl(product, 0) || product.image || ""
  const [imgSrc, setImgSrc] = useState(seoSrc)
  const [fallbackStep, setFallbackStep] = useState(0)
  const [noImage, setNoImage] = useState(!seoSrc)

  const categoryName = product.category?.name || "Marine Parts"
  const brandLabel = getPrimaryBrandLabel(product)
  const partCode = product.mpn || product.modelNumber || product.sku || ""
  const altText = getProductAngleAlt(product, 0)
  const snippet = product.summary || product.description || ""

  return (
    <Link
      href={`/product/${getProductSlug(product)}`}
      className={`group marine-card-interactive block h-full rounded-lg p-3 sm:p-4 border transition-all duration-300 hover:-translate-y-2 ${
        isLight
          ? "bg-white border-border marine-shadow hover:border-primary hover:marine-shadow-hover"
          : "bg-white/[0.04] border-white/15 backdrop-blur-md hover:border-white hover:shadow-2xl"
      }`}
    >
      {/* Image Well */}
      <div
        className={`relative aspect-[4/3] sm:h-[210px] md:h-[230px] w-full rounded-md overflow-hidden mb-3 sm:mb-4 flex items-center justify-center ${
          isLight ? "bg-background" : "bg-white/5"
        }`}
      >
        {!noImage && imgSrc ? (
          <Image
            src={imgSrc}
            alt={altText}
            title={altText}
            fill
            unoptimized
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            onError={() => {
              if (fallbackStep === 0 && product.image && imgSrc !== product.image) {
                setFallbackStep(1)
                setImgSrc(product.image)
              } else {
                setNoImage(true)
              }
            }}
            className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:rotate-[1deg]"
          />
        ) : (
          <div className="flex flex-col items-center gap-1.5 px-3 text-center text-muted-foreground">
            <Camera className="w-7 h-7 opacity-60" />
            <span className="text-[11px] font-bold uppercase tracking-wider">Photos on Request</span>
          </div>
        )}

        {/* Subtle Hover Gradient Overlay */}
        <div
          className={`absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none ${
            isLight
              ? "bg-gradient-to-b from-transparent via-transparent to-primary/45"
              : "bg-gradient-to-b from-transparent via-transparent to-black/45"
          }`}
        />
      </div>

      {/* Text Content */}
      <div className="flex flex-col flex-1">
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-accent group-hover:text-accent-soft transition-colors duration-300 mb-1 block truncate">
          {categoryName}
        </span>

        <h3
          className={`text-sm sm:text-base font-bold leading-snug line-clamp-2 min-h-[2.5rem] sm:min-h-[2.75rem] mb-1.5 transition-colors duration-300 ${
            isLight
              ? "text-primary group-hover:text-white"
              : "text-white group-hover:text-primary"
          }`}
        >
          {product.title}
        </h3>

        {snippet && (
          <p
            className={`text-xs sm:text-[13px] line-clamp-2 leading-relaxed mb-2 transition-colors duration-300 ${
              isLight
                ? "text-muted-foreground group-hover:text-white/75"
                : "text-white/60 group-hover:text-muted-foreground"
            }`}
          >
            {snippet}
          </p>
        )}

        {(brandLabel || partCode) && (
          <p
            className={`text-xs font-medium truncate transition-colors duration-300 ${
              isLight
                ? "text-muted-foreground group-hover:text-white/80"
                : "text-white/60 group-hover:text-muted-foreground"
            }`}
          >
            {brandLabel ? `Brand: ${brandLabel}` : ""}
            {brandLabel && partCode ? " · " : ""}
            {partCode ? partCode : ""}
          </p>
        )}

        {/* Slide-in CTA */}
        <div
          className={`flex items-center gap-1.5 mt-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 ${
            isLight ? "text-accent-soft" : "text-primary"
          }`}
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}
