"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { getProductAngleAlt, getProductSeoImageUrl } from "@/lib/site-config"
import { getProductSlug } from "@/lib/utils"

interface ProductCardProps {
  product: {
    _id: string
    slug?: string
    title: string
    image: string
    images?: string[]
    imageAlt?: string
    primaryKeyword?: string
    modelNumber?: string
    sku?: string
    brandName?: string
    brand?: {
      name: string
    }
    category?: {
      name: string
    }
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const seoSrc = getProductSeoImageUrl(product, 0) || product.image || "/placeholder.svg"
  const [imgSrc, setImgSrc] = useState(seoSrc)
  const [fallbackStep, setFallbackStep] = useState(0)

  const categoryName = product.category?.name || 'Marine Parts'
  const altText = getProductAngleAlt(product, 0)

  return (
    <Link href={`/product/${getProductSlug(product)}`} className="group block h-full bg-white border border-border hover:border-accent transition-all relative">
        <div className="aspect-[4/5] relative overflow-hidden bg-muted">
            <Image 
            src={imgSrc} 
            alt={altText}
            title={altText}
            fill
            unoptimized
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            onError={() => {
                if (fallbackStep === 0 && product.image && imgSrc !== product.image) {
                    setFallbackStep(1);
                    setImgSrc(product.image);
                } else if (fallbackStep < 2) {
                    setFallbackStep(2);
                    setImgSrc("/placeholder.svg");
                }
            }}
            className="object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                <span className="px-5 py-2 bg-accent text-white text-xs font-bold uppercase tracking-widest shadow-xl">Details</span>
            </div>
        </div>
        <div className="p-4 border-t border-border">
            <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-bold mb-1 block">
            {categoryName}
            </span>
            <h3 className="text-sm font-bold text-primary line-clamp-2 uppercase tracking-tight group-hover:text-accent transition-colors">
            {product.title}
            </h3>
        </div>
    </Link>
  )
}
