'use client';

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ShieldCheck, Globe, Cpu, ClipboardCheck, PackageCheck, FileSearch } from "lucide-react"

const orderSteps = [
  {
    icon: FileSearch,
    title: "01. Share Part Details",
    description: "Send the manufacturer name, model, part number, or nameplate photo via our quote form or email."
  },
  {
    icon: ClipboardCheck,
    title: "02. Availability & 30-Day Return",
    description: "Receive confirmation of stock, exact unit condition (new, unused surplus, or used), 30-day return terms, and pricing."
  },
  {
    icon: ShieldCheck,
    title: "03. Inspection & Approval",
    description: "Review inspection photos, nameplate verification, and bench-check notes before confirming your order."
  },
  {
    icon: PackageCheck,
    title: "04. Dispatch Within 24 Hours",
    description: "Stocked items ship within 24 hours in ESD-safe export packaging with commercial documentation."
  },
  {
    icon: Cpu,
    title: "Obsolete Spares Matching",
    description: "Sourcing support for legacy automation boards, controllers, and discontinued ship systems."
  },
  {
    icon: Globe,
    title: "Every-Port Global Delivery",
    description: "Air courier and freight dispatch from Bhavnagar/Alang, Gujarat to every major marine port worldwide."
  }
]

export function FeatureSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [isVideoVisible, setIsVideoVisible] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(false)
  const bentoRef = useRef<HTMLDivElement>(null)
  const videoSectionRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )

    const videoObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVideoVisible(true)
      },
      { threshold: 0.1 }
    )

    const headerObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHeaderVisible(true)
      },
      { threshold: 0.1 }
    )

    if (bentoRef.current) observer.observe(bentoRef.current)
    if (videoSectionRef.current) videoObserver.observe(videoSectionRef.current)
    if (headerRef.current) headerObserver.observe(headerRef.current)

    return () => {
      if (bentoRef.current) observer.unobserve(bentoRef.current)
      if (videoSectionRef.current) videoObserver.unobserve(videoSectionRef.current)
      if (headerRef.current) headerObserver.unobserve(headerRef.current)
    }
  }, [])

  return (
    <section className="py-12 sm:py-16 md:py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bento Grid */}
        <div
          ref={bentoRef}
          className="grid md:grid-cols-4 mb-16 sm:mb-24 md:mb-32 md:grid-rows-[300px_300px] gap-4 sm:gap-6 md:gap-8"
        >
          {/* Left Large Block - Inspection & Verification */}
          <div
            className={`relative rounded-none overflow-hidden h-[500px] md:h-auto md:col-span-2 md:row-span-2 transition-all duration-1000 ease-out border border-border bg-primary ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <img
              src="/hero-bg.png"
              alt="Marine Bridge Electronics and Engine Control Systems"
              className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply transition-transform duration-1000"
            />
            <div className="absolute bottom-4 sm:bottom-6 md:bottom-10 left-4 sm:left-6 md:left-10 right-4 sm:right-6 md:right-10 bg-primary/95 backdrop-blur-md p-5 sm:p-6 md:p-10 border border-white/10">
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl text-white mb-2 sm:mb-3 md:mb-4 font-bold uppercase tracking-tight">
                  Pre-Dispatch <span className="text-accent underline underline-offset-4 sm:underline-offset-8">Inspection</span>
                </h3>
                <p className="text-[10px] sm:text-xs text-white/80 leading-relaxed font-medium">
                  Every module and spare part is checked for nameplate accuracy, terminal and board condition, and functional readiness prior to packing.
                </p>
              </div>
            </div>
          </div>

          {/* Top Right - Alang Yard Sourcing */}
          <div
            className={`rounded-none p-10 flex flex-col justify-center md:col-span-2 relative overflow-hidden transition-all duration-1000 ease-out border border-border bg-foreground ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            style={{ transitionDelay: '150ms' }}
          >
            <img
              src="/industrial-electronics-new.png"
              alt="Marine Industrial Electronics and Automation Modules"
              className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
            />

            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl md:text-4xl text-white mb-2 font-extrabold tracking-tighter uppercase">
                Alang Yard Sourcing
              </h3>
              <h3 className="text-lg sm:text-xl md:text-2xl text-accent mb-4 sm:mb-5 md:mb-6 font-medium italic opacity-90">
                Bhavnagar, Gujarat, India
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/90 text-[10px] font-bold uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 bg-accent" />
                  <span>Direct Vessel Salvage &amp; Surplus Stock</span>
                </div>
                <div className="flex items-center gap-3 text-white/90 text-[10px] font-bold uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 bg-accent" />
                  <span>Transparent Condition Grades (New / Unused Surplus / Used)</span>
                </div>
                <div className="flex items-center gap-3 text-white/90 text-[10px] font-bold uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 bg-accent" />
                  <span>Part-Number &amp; Nameplate Verification</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Right - Worldwide Export */}
          <div
            className={`rounded-none p-10 flex flex-col justify-center relative overflow-hidden md:col-span-2 transition-all duration-1000 ease-out bg-white border border-border ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <img
              src="/global-fleet-new.png"
              alt="Worldwide Marine Spare Parts Export"
              className="absolute inset-0 w-full h-full object-cover transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-primary/45" />

            <div className="relative z-10 flex flex-col justify-center h-full text-left items-start">
              <div className="inline-flex items-center justify-center w-14 h-14 mb-6 bg-primary text-white border border-white/20">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-sans text-[10px] font-extrabold uppercase tracking-[0.4em] mb-2 text-white">
                Global Dispatch
              </h3>
              <h3 className="text-3xl mb-2 text-white font-extrabold tracking-tight uppercase">
                Worldwide Courier &amp; Freight
              </h3>
            </div>
          </div>
        </div>

        <div
          ref={videoSectionRef}
          className="grid lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-20 items-center mt-12 sm:mt-16 md:mt-20"
        >
          <div
            className={`relative aspect-[3/4] rounded-none overflow-hidden transition-all duration-1000 ease-out border border-border shadow-[inset_0_0_60px_rgba(0,0,0,0.1)] ${
              isVideoVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <img
              src="/marine-automation-new.png"
              alt="Marine Automation Control Modules"
              className="absolute inset-0 w-full h-full object-cover brightness-90 hover:brightness-100 transition-all duration-1000"
            />
          </div>

          <div
            ref={headerRef}
            className={`transition-all duration-1000 ease-out ${
              isVideoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <span
              className={`text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-accent font-bold mb-4 sm:mb-5 md:mb-6 block ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`}
              style={headerVisible ? { animationDelay: '0.2s', animationFillMode: 'forwards' } : {}}
            >
              How to Order
            </span>
            <h2
              className={`font-sans font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-primary mb-5 sm:mb-6 md:mb-8 text-balance uppercase tracking-tighter ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`}
              style={headerVisible ? { animationDelay: '0.4s', animationFillMode: 'forwards' } : {}}
            >
              Simple 4-Step <span className="text-accent italic font-medium">Sourcing</span>
            </h2>
            <p
              className={`text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed mb-8 sm:mb-10 max-w-md ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`}
              style={headerVisible ? { animationDelay: '0.6s', animationFillMode: 'forwards' } : {}}
            >
              Send your brand, model, and part number. We verify stock, share condition details, and arrange worldwide shipping.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {orderSteps.map((step) => (
                <div
                  key={step.title}
                  className="group p-5 sm:p-6 marine-transition border border-border/50 bg-white hover:bg-background"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 mb-4 group-hover:bg-primary group-hover:text-white marine-transition bg-background text-primary border border-border shadow-sm">
                    <step.icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-[10px] font-extrabold text-primary uppercase tracking-[0.2em] mb-2">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/warranty-and-testing"
                className="text-xs font-bold uppercase tracking-widest text-primary hover:text-accent underline underline-offset-4"
              >
                Read Testing &amp; Warranty Policy →
              </Link>
              <Link
                href="/shipping-and-export"
                className="text-xs font-bold uppercase tracking-widest text-primary hover:text-accent underline underline-offset-4"
              >
                Shipping &amp; Export Info →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
