"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Package, Cpu, Gauge, Globe, ChevronRight, CheckCircle2 } from "lucide-react"

export default function ServicesContent() {
  const services = [
    {
      title: "Marine Spare Parts Sourcing",
      description: "Direct sourcing of used, unused surplus, and new marine spare parts from Alang Shipyard for main engines, auxiliary machinery, pumps, purifiers, and deck equipment.",
      icon: Package,
      features: ["Part-Number & Nameplate Matching", "Engine, Pump & Purifier Spares", "Transparent Condition Grading"]
    },
    {
      title: "Automation & Electronics Spares",
      description: "Supply of PLC modules, remote I/O cards, alarm monitoring panels, power supplies, and sensors for vessel control rooms and bridge systems.",
      icon: Cpu,
      features: ["PLC & I/O Modules", "Alarm & Monitoring Cards", "Bridge & Navigation Electronics"]
    },
    {
      title: "Pre-Dispatch Inspection & Testing",
      description: "Every unit undergoes physical inspection, terminal and PCB check, nameplate verification, and bench power-up checks where applicable before packing.",
      icon: Gauge,
      features: ["Pre-Dispatch Unit Photos", "Nameplate & Serial Verification", "Written Warranty Terms per Quote"]
    },
    {
      title: "Urgent Sourcing & Worldwide Export",
      description: "Sourcing support for discontinued or obsolete ship spares along with export-grade packing, commercial documentation, and courier or freight dispatch.",
      icon: Globe,
      features: ["Obsolete Part Search", "DHL / FedEx Air Courier", "Commercial Export Paperwork"]
    }
  ]

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[55dvh] pt-28 sm:pt-32 md:pt-36 flex items-center justify-center bg-primary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/services-hero.png"
            alt="Marine Spare Parts Sourcing and Export Services"
            fill
            priority
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 text-center px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-accent tracking-[0.3em] sm:tracking-[0.4em] uppercase text-[9px] sm:text-[10px] font-bold mb-3 sm:mb-4 block">
              Bhavnagar · Near Alang Shipyard
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-white uppercase tracking-tighter mb-4 sm:mb-6">
              Marine Spare Parts Sourcing{" "}
              <span className="text-accent italic">&amp;</span> Export Services
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group border border-border bg-white p-6 sm:p-8 md:p-10 lg:p-12 hover:border-accent transition-all duration-700"
            >
              <div className="flex items-start justify-between mb-5 sm:mb-6 md:mb-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-muted flex items-center justify-center group-hover:bg-primary transition-colors">
                  <service.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-accent group-hover:text-white" />
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl md:text-3xl font-sans font-bold text-primary mb-4 sm:mb-5 md:mb-6 uppercase tracking-tight group-hover:text-accent transition-colors">
                {service.title}
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed mb-6 sm:mb-8 md:mb-10">
                {service.description}
              </p>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 md:mb-10">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 sm:gap-3 text-[10px] font-bold uppercase tracking-widest text-primary/70">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className="pt-5 sm:pt-6 md:pt-8 border-t border-border flex items-center justify-between text-primary hover:text-accent transition-colors"
              >
                <span className="text-[10px] font-black uppercase tracking-[0.25em] sm:tracking-[0.3em]">
                  Request a Quote
                </span>
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-accent group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary p-6 sm:p-8 md:p-12 lg:p-20 text-center relative overflow-hidden text-white border border-white/5">
            <div className="absolute inset-0 bg-accent/5 pointer-events-none" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-sans font-bold mb-5 sm:mb-6 md:mb-8 uppercase tracking-tighter">
              Need a Part <span className="text-accent italic">Number</span> Checked?
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-white/75 mb-8 sm:mb-10 md:mb-12 max-w-2xl mx-auto leading-relaxed">
              Send the brand, model, or nameplate photo to our Bhavnagar team. We will confirm availability, unit condition, and export shipping options.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 md:gap-6">
              <Link href="/contact" className="px-6 sm:px-8 md:px-10 py-4 sm:py-5 bg-accent text-white font-bold uppercase tracking-widest text-[10px] sm:text-xs hover:bg-white hover:text-primary transition-all shadow-2xl">
                Request Availability
              </Link>
              <Link href="/products" className="px-6 sm:px-8 md:px-10 py-4 sm:py-5 border border-white/20 text-white font-bold uppercase tracking-widest text-[10px] sm:text-xs hover:bg-white hover:text-primary transition-all">
                Browse Inventory
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
