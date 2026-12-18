"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Anchor, ShieldCheck } from "lucide-react"
import { motion } from "framer-motion"

export function Hero() {
  return (
    <section className="relative pt-[90px] bg-[#F6F9FE] overflow-hidden">
      <div className="relative w-full max-w-[1920px] mx-auto aspect-[9/16] md:aspect-[1920/800]">
        {/* Mobile Hero Image */}
        <Image
          src="/hero-mobile.png"
          alt="Corona Marine Parts - Marine Automation Systems, Control Consoles & Ship Spare Parts"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center md:hidden"
        />

        {/* Desktop Hero Image */}
        <Image
          src="/hero-desktop.png"
          alt="Corona Marine Parts - Marine Automation Systems, Oil Mist Detectors & Ship Spare Parts"
          fill
          priority
          sizes="100vw"
          className="hidden md:block object-cover object-center"
        />

        {/* Content positioned strictly inside the empty canvas space (top 13.5%–42% on mobile, left 45% below corner on desktop) */}
        <div className="absolute inset-x-0 top-[13.5%] bottom-[58%] px-5 sm:px-8 flex flex-col justify-center z-20 md:top-[18%] md:bottom-[5%] md:left-0 md:right-auto md:w-[45%] md:pl-8 lg:pl-14 xl:pl-20 md:pr-4">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 sm:gap-2.5 mb-1 sm:mb-2.5 lg:mb-3"
            >
              <span className="w-5 sm:w-8 h-[2px] bg-[#B88B32]" />
              <span className="text-[9px] sm:text-xs md:text-[9px] lg:text-[11px] xl:text-xs font-bold text-primary/80 uppercase tracking-[0.2em] sm:tracking-[0.28em]">
                Marine Spare Parts Supplier
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[21px] sm:text-3xl md:text-[22px] lg:text-[32px] xl:text-[42px] 2xl:text-[52px] font-sans font-extrabold text-primary leading-[1.08] uppercase tracking-tight mb-1.5 sm:mb-3 lg:mb-4"
            >
              Quality <span className="text-[#B88B32]">Marine Parts</span>{" "}
              <span className="block">Delivered Worldwide</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[11px] sm:text-sm md:text-[11px] lg:text-sm xl:text-base text-slate-600 mb-2.5 sm:mb-4 lg:mb-6 max-w-md font-sans leading-snug lg:leading-relaxed"
            >
              Genuine marine automation, bridge consoles &amp; ship machinery.{" "}
              <a
                href="tel:+919376502550"
                className="text-primary font-bold hover:text-[#B88B32] transition-colors inline-block mt-0.5 sm:mt-1 whitespace-nowrap"
              >
                Call: +91 93765 02550
              </a>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-row flex-wrap gap-2.5 sm:gap-3 lg:gap-4"
            >
              <Link
                href="/products"
                className="px-4 py-2 sm:px-6 sm:py-3 md:px-4 md:py-2 lg:px-6 lg:py-3 xl:px-7 xl:py-3.5 bg-primary text-white font-bold uppercase tracking-widest text-[10px] sm:text-xs md:text-[10px] lg:text-xs hover:bg-[#B88B32] transition-all shadow-md flex items-center justify-center gap-2"
              >
                View Products <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 sm:px-6 sm:py-3 md:px-4 md:py-2 lg:px-6 lg:py-3 xl:px-7 xl:py-3.5 border border-primary/35 bg-white/90 backdrop-blur-sm text-primary font-bold uppercase tracking-widest text-[10px] sm:text-xs md:text-[10px] lg:text-xs hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2"
              >
                Get Quote <Anchor className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              </Link>
            </motion.div>

            {/* Desktop Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="hidden lg:flex items-center gap-8 mt-5 xl:mt-7 pt-4 xl:pt-5 border-t border-primary/10"
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 xl:w-7 xl:h-7 text-[#B88B32] shrink-0" />
                <div>
                  <span className="text-xs xl:text-sm font-bold text-primary block leading-tight">ISO 9001</span>
                  <span className="text-[9px] xl:text-[10px] tracking-widest uppercase font-bold text-slate-500 block">
                    Certified Quality
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Anchor className="w-6 h-6 xl:w-7 xl:h-7 text-[#B88B32] shrink-0" />
                <div>
                  <span className="text-xs xl:text-sm font-bold text-primary block leading-tight">Global</span>
                  <span className="text-[9px] xl:text-[10px] tracking-widest uppercase font-bold text-slate-500 block">
                    Worldwide Export
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
