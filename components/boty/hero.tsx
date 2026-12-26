"use client"

import Link from "next/link"
import { motion } from "framer-motion"

const HERO_STATS = [
  { value: "2023", label: "Founded in Alang, India" },
  { value: "24hr", label: "Stocked Parts Dispatch" },
  { value: "30-Day", label: "Return & Warranty Policy" },
]

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-primary-dark pt-28 sm:pt-32 md:pt-28 pb-6 md:pb-8"
      style={{
        backgroundImage: "url(/hero-bg.webp)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Background Hero Video (swap /hero.webm or /hero-video.mp4 anytime) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/hero-bg.webp"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center z-[1] opacity-80"
      >
        <source src="/hero.webm" type="video/webm" />
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Cinematic Navy Overlay for Crisp Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,24,43,0.62) 0%, rgba(14,42,71,0.52) 55%, rgba(7,24,43,0.82) 100%)",
        }}
      />

      {/* Centered Hero Copy */}
      <div className="relative z-[3] flex-1 flex items-center justify-center max-w-5xl mx-auto px-5 sm:px-8 w-full pt-8 md:pt-12">
        <div className="text-center flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-accent-soft mb-5"
          >
            Alang &middot; Bhavnagar, Gujarat, India
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-extrabold text-white leading-[1.12] tracking-tight max-w-4xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]"
          >
            Marine <span className="text-accent-soft">Automation</span> &amp; Ship{" "}
            <span className="text-accent-soft">Spare Parts</span> Supplier in India
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-white/90 leading-relaxed max-w-2xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
          >
            New, unused surplus, and used marine automation modules, PLC/I/O cards, fire panels, and machinery spares from Bhavnagar, near Alang. Send your part number or nameplate photo for stock, condition, and export pricing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-7 sm:mt-8 flex flex-row flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            <Link
              href="/products"
              className="px-7 sm:px-9 py-3 sm:py-3.5 rounded-md bg-primary hover:bg-primary-light border border-primary-light/60 text-white text-xs sm:text-[13px] font-extrabold uppercase tracking-wider shadow-[0_8px_20px_rgba(0,0,0,0.28)] hover:-translate-y-0.5 transition-all"
            >
              Explore Equipment
            </Link>
            <Link
              href="/contact"
              className="px-7 sm:px-9 py-3 sm:py-3.5 rounded-md bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/35 hover:border-white text-white text-xs sm:text-[13px] font-extrabold uppercase tracking-wider hover:-translate-y-0.5 transition-all"
            >
              Request Quote
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom Clean Card-less Stats Bar (Aarfa-marine signature) */}
      <div className="relative z-[3] max-w-6xl mx-auto px-5 sm:px-8 w-full mt-10 pt-5 border-t border-white/15">
        <div className="grid grid-cols-3 gap-2 sm:gap-6">
          {HERO_STATS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-3 text-center"
            >
              <span className="text-xl sm:text-2xl md:text-[28px] font-extrabold text-accent leading-none">
                {item.value}
              </span>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white/85 leading-tight">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
