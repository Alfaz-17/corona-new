"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { CheckCircle2, Package, Cpu, Gauge, ShieldCheck, Compass, Search } from "lucide-react"

export function SEOIntro() {
  const supplyCategories = [
    { title: "Marine automation spare parts", icon: Cpu, href: "/products/marine-automation" },
    { title: "Engine room automation solutions", icon: Cpu, href: "/engine-room-automation-solutions" },
    { title: "Engine room automation system", icon: Package, href: "/products/engine-room-automation-system" },
    { title: "Marine fire alarm panel spares", icon: ShieldCheck, href: "/marine-fire-alarm-panel" },
    { title: "Marine PLC & I/O modules", icon: Package, href: "/products/plc-and-io-modules" },
    { title: "Marine sensors & transmitters", icon: Compass, href: "/products/marine-automation-sensors" },
    { title: "Engine alarm & monitoring systems", icon: Gauge, href: "/products/engine-alarms" },
    { title: "Technical buying guides", icon: Search, href: "/blog" },
  ]

  const whyBuyFromUs = [
    "Stocked marine automation, PLC, HMI, PCB cards & sensor spares from Alang Yard",
    "Nameplate, revision & pin/terminal inspection with pre-dispatch photos",
    "24-hour dispatch for in-stock orders in ESD anti-static export packing",
    "30-day return & replacement policy with transparent condition grading",
    "Every-port global delivery via DHL/FedEx air courier and sea freight",
  ]

  return (
    <section className="py-12 sm:py-16 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-20 items-start">
          {/* Left Content - Overview & Why Buy From Us */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <span className="text-accent tracking-[0.3em] sm:tracking-[0.4em] uppercase text-[9px] sm:text-[10px] font-bold mb-3 sm:mb-4 block">
                Alang, Bhavnagar · Gujarat, India
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-sans font-bold text-primary leading-tight tracking-tighter uppercase mb-4 sm:mb-6">
                Marine Automation &amp; <br className="hidden sm:block" />
                <span className="text-accent italic">Ship Spare Parts</span> from Alang
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed">
                Corona Marine Parts supplies new, unused surplus, and used marine automation parts, ship electronics, PLC/I/O modules, and machinery spares from Alang, Bhavnagar, India. Every stocked item ships within 24 hours to every major global port with a 30-day return policy.
              </p>
            </div>

            <div className="p-5 sm:p-6 md:p-8 bg-muted/20 border-l-4 border-accent">
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-2">
                24-Hour Dispatch · 30-Day Return · Every-Port Delivery
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Send your maker, model, or exact part number to confirm live availability, hardware condition (new, unused surplus, or used), and express port delivery worldwide.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Why Buy From Us</h3>
              <div className="grid grid-cols-1 gap-3">
                {whyBuyFromUs.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    <span className="text-xs font-bold text-primary/85">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Content - What We Supply */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-primary p-6 sm:p-8 md:p-10 lg:p-14 border border-white/10 relative"
          >
            <h3 className="text-xl sm:text-2xl font-sans font-bold text-white mb-6 sm:mb-8 tracking-tight uppercase">
              What We <span className="text-accent italic">Supply</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-5">
              {supplyCategories.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                    <item.icon className="w-4 h-4 text-accent group-hover:text-white" />
                  </div>
                  <span className="text-xs font-bold text-white/80 leading-snug group-hover:text-white transition-colors uppercase tracking-wider pt-1">
                    {item.title}
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[10px] text-white/60 uppercase tracking-[0.15em] leading-relaxed">
                Looking for an obsolete or unlisted part number?
              </p>
              <Link
                href="/contact"
                className="px-5 py-2.5 bg-accent text-white text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-colors"
              >
                Send Part Number
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
