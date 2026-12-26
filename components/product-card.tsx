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
      className={`group marine-card-interactive flex flex-col h-full min-w-0 rounded-lg p-2.5 sm:p-4 border transition-all duration-300 hover:-translate-y-1.5 ${
        isLight
          ? "bg-white border-border marine-shadow hover:border-primary hover:marine-shadow-hover"
          : "bg-white/[0.04] border-white/15 backdrop-blur-md hover:border-white hover:shadow-2xl"
      }`}
    >
      {/* Image Well */}
      <div
        className={`relative h-[145px] min-[420px]:h-[175px] sm:h-[210px] md:h-[230px] w-full rounded-md overflow-hidden mb-2.5 sm:mb-4 flex items-center justify-center shrink-0 ${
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
            className="object-contain p-1.5 sm:p-2 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:rotate-[1deg]"
          />
        ) : (
          <div className="flex flex-col items-center gap-1.5 px-2 text-center text-muted-foreground">
            <Camera className="w-6 h-6 sm:w-7 sm:h-7 opacity-60" />
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
              Photos on Request
            </span>
          </div>
        )}

        <div
          className={`absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none ${
            isLight
              ? "bg-gradient-to-b from-transparent via-transparent to-primary/45"
              : "bg-gradient-to-b from-transparent via-transparent to-black/45"
          }`}
        />
      </div>

      {/* Text Content */}
      <div className="flex flex-col flex-1 min-w-0">
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-accent group-hover:text-accent-soft transition-colors duration-300 mb-1 block truncate">
          {categoryName}
        </span>

        <h3
          className={`text-[13px] sm:text-base font-bold leading-snug line-clamp-2 min-h-[2.25rem] sm:min-h-[2.75rem] mb-1 sm:mb-1.5 break-words transition-colors duration-300 ${
            isLight
              ? "text-primary group-hover:text-white"
              : "text-white group-hover:text-primary"
          }`}
        >
          {product.title}
        </h3>

        {snippet && (
          <p
            className={`hidden sm:line-clamp-2 text-[13px] leading-relaxed mb-2 break-words transition-colors duration-300 ${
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
            className={`mt-auto text-[11px] sm:text-xs font-medium truncate transition-colors duration-300 ${
              isLight
                ? "text-muted-foreground group-hover:text-white/80"
                : "text-white/60 group-hover:text-muted-foreground"
            }`}
          >
            {brandLabel ? brandLabel : ""}
            {brandLabel && partCode ? " · " : ""}
            {partCode ? partCode : ""}
          </p>
        )}

        {/* Slide-in CTA (desktop hover only so mobile cards stay tight) */}
        <div
          className={`hidden sm:flex items-center gap-1.5 mt-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 ${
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
