"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Mail, MapPin, Phone, User, Linkedin, MessageCircle } from "lucide-react"
import { Logo } from "@/components/common/logo"
import { useEffect, useState } from "react"
import api from "@/lib/api"
import { COMPANY_INFO } from "@/lib/site-config"
import { trackConversion } from "@/lib/analytics"
import { getCategorySeoProfile } from "@/lib/category-seo"
import { getCategorySlug } from "@/lib/utils"

export function Footer({ initialCategories }: { initialCategories?: any[] }) {
  const pathname = usePathname()
  const [categories, setCategories] = useState<any[]>(initialCategories || [])

  useEffect(() => {
    if (initialCategories && initialCategories.length > 0) return
    api
      .get("/categories")
      .then((res) => setCategories((res.data || []).slice(0, 6)))
      .catch(() => {})
  }, [initialCategories])

  if (pathname?.startsWith("/admin")) return null

  const categoryLinks = (() => {
    const core = [
      { name: "Marine Automation", href: "/products/marine-automation" },
      { name: "Engine Room Automation System", href: "/products/engine-room-automation-system" },
      { name: "Engine Room Automation Solutions", href: "/engine-room-automation-solutions" },
      { name: "PLC & I/O Modules", href: "/products/plc-and-io-modules" },
      { name: "Control Modules", href: "/products/marine-automation-control-modules" },
      { name: "Sensors & Transmitters", href: "/products/marine-automation-sensors" },
      { name: "PCB Cards", href: "/products/pcb-cards" },
      { name: "Control Panels", href: "/products/marine-control-panels" },
      { name: "Engine Alarms", href: "/products/engine-alarms" },
      { name: "Marine Fire Alarm Panel", href: "/marine-fire-alarm-panel" },
      { name: "Marine Fire Alarm System", href: "/products/marine-fire-alarm-system" },
      { name: "Fire & Safety", href: "/products/fire-and-safety" },
    ]
    const seen = new Set(core.map((c) => c.href))
    const extras = categories
      .map((cat) => {
        const rawSlug = getCategorySlug(cat)
        const profile = getCategorySeoProfile(rawSlug || cat.name || "", cat.name)
        const hrefSlug = rawSlug && !/alaram/i.test(rawSlug) ? rawSlug : profile.slug
        return {
          name: profile.name === "Automation" ? "Marine Automation" : profile.name,
          href: `/products/${hrefSlug}`,
        }
      })
      .filter((item) => {
        if (seen.has(item.href)) return false
        seen.add(item.href)
        return true
      })
    return [...core, ...extras]
  })()

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "All Products", href: "/products" },
    { name: "Live Stock List", href: "/stock-list" },
    { name: "Brands", href: "/brands" },
    { name: "Services", href: "/services" },
    { name: "Obsolete Spares", href: "/obsolete-marine-automation-parts" },
    { name: "Sell Surplus Spares", href: "/sell-surplus-spares" },
    { name: "Technical Guides", href: "/blog" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <footer id="contact" className="relative bg-primary-dark text-white/75 pt-14 md:pt-18 pb-8 overflow-hidden">
      {/* Top Gradient Accent Bar (Navy -> Marine Gold) */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background: "linear-gradient(90deg, #1A426E 0%, #C9A24D 55%, #E2C887 100%)",
        }}
      />

      {/* Subtle Creative Dot Matrix Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#C9A24D 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="inline-block bg-white p-2 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
              <Logo size="sm" variant="dark" />
            </div>
            <div>
              <p className="text-lg font-extrabold text-white tracking-wide">
                CORONA MARINE PARTS
              </p>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent mt-0.5">
                Marine Automation &amp; Ship Spares Supplier
              </p>
            </div>
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              Supplier of inspected used, unused surplus, and new marine automation, electronics, and ship machinery spares sourced from Alang Shipyard with worldwide dispatch.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  trackConversion("whatsapp_click", { location: "footer" })
                  window.open(COMPANY_INFO.whatsappHref, "_blank", "noopener,noreferrer")
                }}
                aria-label="WhatsApp Corona Marine Parts"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                onClick={() => trackConversion("email_click", { location: "footer" })}
                aria-label="Email Corona Marine Parts"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent text-white flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Corona Marine Parts"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#0A66C2] text-white flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.14em] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center text-sm text-white/80 hover:text-white transition-all duration-200 hover:translate-x-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Head Office */}
          <div className="md:col-span-3 space-y-5">
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-[0.14em] mb-4">
                Head Office
              </h3>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <p className="text-sm text-white/80 leading-relaxed">
                  {COMPANY_INFO.fullAddress}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-[0.14em] mb-3">
                Policies
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/warranty-and-testing" className="text-white/75 hover:text-accent-soft transition-colors">
                    Testing &amp; 30-Day Return
                  </Link>
                </li>
                <li>
                  <Link href="/shipping-and-export" className="text-white/75 hover:text-accent-soft transition-colors">
                    24-Hour Dispatch &amp; Export
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Card */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.14em] mb-4">
              Contact Us
            </h3>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.05] border border-white/10">
              <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-accent-soft">
                  Supply Desk
                </span>
                <span className="text-sm font-semibold text-white">
                  Alang / Bhavnagar Team
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <Phone className="w-3.5 h-3.5 text-accent" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                  Phone / WhatsApp
                </span>
              </div>
              <a
                href={COMPANY_INFO.phoneHref}
                onClick={() => trackConversion("phone_click", { location: "footer" })}
                className="text-sm font-semibold text-white/90 hover:text-accent-soft transition-colors"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>

            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <Mail className="w-3.5 h-3.5 text-accent" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                  Email
                </span>
              </div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                onClick={() => trackConversion("email_click", { location: "footer" })}
                className="text-sm text-white/90 hover:text-accent-soft transition-colors break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </div>

            <Link
              href="/contact"
              className="inline-block text-sm font-semibold text-accent-soft hover:underline pt-1"
            >
              Send nameplate photo for quote →
            </Link>
          </div>
        </div>

        {/* Category Links Row (preserves SEO internal links cleanly) */}
        <div className="mt-10 pt-6 border-t border-white/10">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/50 mb-3">
            Marine Spare Part Categories
          </p>
          <div className="flex flex-wrap gap-2">
            {categoryLinks.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="px-3 py-1 rounded-full border border-white/12 bg-white/[0.03] text-xs font-medium text-white/75 hover:border-accent hover:text-accent-soft transition-colors"
              >
                {cat.name}
              </Link>
            ))}
            <Link
              href="/sitemap.xml"
              className="px-3 py-1 rounded-full border border-white/12 bg-white/[0.03] text-xs font-medium text-white/60 hover:border-accent hover:text-accent-soft transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-accent-soft transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accent-soft transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
