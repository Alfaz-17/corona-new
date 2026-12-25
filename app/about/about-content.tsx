"use client"

import { motion } from 'framer-motion';
import { Shield, Award, Users, Globe, Clock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutContent() {
  const values = [
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'We maintain the highest standards in all our products and services'
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Your success is our priority, and we work to exceed your expectations'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Continuous improvement and innovation drive our commitment to excellence'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Serving maritime professionals worldwide with reliable solutions'
    }
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative min-h-[55dvh] pt-28 sm:pt-32 md:pt-36 flex items-center justify-center overflow-hidden bg-primary">
         <div className="absolute inset-0 z-0">
          <Image 
            src="/about-hero.png" 
            alt="About Corona Marine" 
            fill
            priority
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 to-primary/40" />
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6">
          <motion.div
            className="max-w-4xl"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm font-bold mb-3 sm:mb-4 block">Our Legacy</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-sans font-bold text-white uppercase tracking-wider mb-4 sm:mb-6">
              About Corona Marine Parts
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/80 max-w-2xl mx-auto">
              Your Premier Partner for Marine Automation & Spare Parts
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Profile */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase text-accent font-bold mb-3 sm:mb-4 font-sans">Corporate Identity</h2>
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-sans font-bold text-primary mb-5 sm:mb-6 md:mb-8 tracking-tighter uppercase">
                About Corona Marine Parts
              </h3>
              <div className="space-y-4 sm:space-y-5 md:space-y-6 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed italic">
                <p>
                  Founded in 2023 in Bhavnagar, Gujarat (near Alang Shipyard), Corona Marine Parts supplies new, unused surplus, and used marine automation equipment, ship electronics, PLC/I/O boards, fire alarm panels, and engine machinery spares to shipowners, managers, and repair yards worldwide.
                </p>
                <p>
                  Backed by our 30-day return policy and 24-hour dispatch for stocked spares, we pack and export to every major Indian and international port—confirming exact unit condition, pre-dispatch photographs, and compatibility before shipping.
                </p>
                <p>
                  Each unit is physically inspected and verified against manufacturer part numbers, revisions, and nameplates prior to ESD-safe export crating.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-bold text-sm uppercase tracking-wider hover:bg-primary transition-all shadow-lg"
                >
                  Request a Quote
                </Link>
                <Link
                  href="/warranty-and-testing"
                  className="inline-flex items-center justify-center px-8 py-4 border border-primary text-primary font-bold text-sm uppercase tracking-wider hover:bg-primary hover:text-white transition-all"
                >
                  Testing &amp; Warranty
                </Link>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <Image
                src="/spare-parts.png"
                alt="Corona Marine Parts Warehouse in Bhavnagar near Alang Shipyard"
                width={800}
                height={600}
                className="rounded-2xl shadow-2xl border border-border"
              />
              <div className="absolute -bottom-6 -left-6 bg-accent p-8 rounded-xl hidden md:block">
                <span className="text-4xl font-bold text-white block">2023</span>
                <span className="text-white/90 text-sm uppercase tracking-wider">Founded · Bhavnagar, IN</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm tracking-[0.3em] uppercase text-accent font-bold mb-4">Values</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-wide">
              Our Core Principles
            </h3>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              The foundations that drive our commitment to the maritime industry.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 hover:border-accent/50 transition-all group"
                >
                  <div className="w-14 h-14 bg-accent/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent transition-colors">
                    <Icon className="w-7 h-7 text-accent group-hover:text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-4 uppercase tracking-wide">
                    {value.title}
                  </h4>
                  <p className="text-white/60 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Corona Marine Parts? */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[10px] tracking-[0.4em] uppercase text-accent font-bold mb-4">Strategic Advantage</h2>
            <h3 className="text-4xl md:text-6xl font-extrabold text-primary mb-6 uppercase tracking-tighter">
              Why Partner With Us?
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Inspected Condition */}
            <div className="p-12 border border-border group hover:border-accent transition-all duration-700">
              <div className="w-16 h-16 bg-muted flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                <Shield className="w-8 h-8 text-accent group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold text-primary mb-6 uppercase tracking-tight">30-Day Return Guarantee</h4>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                Every new, unused surplus, and used spare part sourced from Alang Shipyard is verified against nameplate markings and carries our transparent 30-day return &amp; replacement policy.
              </p>
            </div>

            {/* Worldwide Export */}
            <div className="p-12 border border-border group hover:border-accent transition-all duration-700">
              <div className="w-16 h-16 bg-muted flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                <Globe className="w-8 h-8 text-accent group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold text-primary mb-6 uppercase tracking-tight">24h Dispatch · Every Port</h4>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                In-stock spares dispatch within 24 hours from Bhavnagar, Gujarat in ESD/export packing via air courier and freight to every major maritime port globally.
              </p>
            </div>

            {/* Responsive Sourcing */}
            <div className="p-12 border border-border group hover:border-accent transition-all duration-700">
              <div className="w-16 h-16 bg-muted flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                <Clock className="w-8 h-8 text-accent group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold text-primary mb-6 uppercase tracking-tight">Direct Technical Support</h4>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                Available Monday to Saturday (08:00–18:00 Mon–Fri, 09:00–16:00 Sat) for part-number matching, availability checks, and urgent vessel enquiries.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
