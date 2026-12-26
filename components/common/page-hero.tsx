import React from "react"
import Image from "next/image"
import { HeadlineCurve } from "@/components/common/headline-curve"

interface PageHeroProps {
  title: string
  subtitle?: string
  eyebrow?: string
  image?: string
  compact?: boolean
  headingComponent?: "h1" | "h2" | "div"
  children?: React.ReactNode
}

export function PageHero({
  title,
  subtitle,
  eyebrow,
  image = "/hero-bg.webp",
  compact = false,
  headingComponent = "h1",
  children,
}: PageHeroProps) {
  const Heading = headingComponent

  return (
    <section
      className={`relative flex items-center justify-center text-center overflow-hidden bg-primary-dark text-white ${
        compact
          ? "min-h-[260px] md:min-h-[320px] pt-36 md:pt-44 pb-12 md:pb-16"
          : "min-h-[360px] md:min-h-[460px] pt-40 md:pt-48 pb-16 md:pb-24"
      }`}
    >
      {/* Background image (easily swappable per section) */}
      <Image
        src={image}
        alt=""
        fill
        priority
        unoptimized
        aria-hidden="true"
        className="object-cover object-center opacity-45"
      />

      {/* Deep Corona Navy Gradient Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(135deg, rgba(7,24,43,0.92) 0%, rgba(14,42,71,0.78) 55%, rgba(26,66,110,0.62) 100%)",
        }}
      />

      <div className="relative z-[2] max-w-4xl mx-auto px-5 sm:px-8 w-full">
        {eyebrow && (
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-accent rounded-full" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-accent-soft">
              {eyebrow}
            </span>
            <span className="w-6 h-[2px] bg-accent rounded-full" />
          </div>
        )}

        <Heading
          className={`font-extrabold tracking-tight leading-[1.12] text-white ${
            compact
              ? "text-2xl sm:text-3xl md:text-5xl mb-4"
              : "text-3xl sm:text-5xl md:text-6xl mb-6"
          }`}
        >
          <span className="relative inline-block pb-4 md:pb-5">
            {title}
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 -rotate-[1.5deg] w-[85%] min-w-[120px] max-w-[260px] opacity-90 pointer-events-none">
              <HeadlineCurve className="w-full h-3" />
            </span>
          </span>
        </Heading>

        {subtitle && (
          <p
            className={`text-white/80 font-normal max-w-2xl mx-auto leading-relaxed ${
              compact ? "text-sm sm:text-base" : "text-base sm:text-lg"
            }`}
          >
            {subtitle}
          </p>
        )}

        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  )
}
