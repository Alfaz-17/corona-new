"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, X, Search, ChevronDown, Linkedin, Mail } from "lucide-react"
import api from "@/lib/api"
import { motion, AnimatePresence } from "framer-motion"
import { Logo } from "@/components/common/logo"
import { HeadlineCurve } from "@/components/common/headline-curve"
import { COMPANY_INFO, getProductSeoImageUrl } from "@/lib/site-config"
import { DIRECT_WHATSAPP_URL, WhatsappGlyph } from "@/components/common/floating-whatsapp-button"
import { getCategorySeoProfile } from "@/lib/category-seo"
import { getCategorySlug, getProductSlug } from "@/lib/utils"
import { trackConversion } from "@/lib/analytics"

const CORE_MENU_CATEGORIES = [
  { name: "Marine Automation", href: "/products/marine-automation" },
  { name: "Engine Room Automation System", href: "/products/engine-room-automation-system" },
  { name: "PLC & I/O Modules", href: "/products/plc-and-io-modules" },
  { name: "Control Modules", href: "/products/marine-automation-control-modules" },
  { name: "Sensors & Transmitters", href: "/products/marine-automation-sensors" },
  { name: "PCB Cards", href: "/products/pcb-cards" },
  { name: "Marine Control Panels", href: "/products/marine-control-panels" },
  { name: "Engine Alarms", href: "/products/engine-alarms" },
  { name: "Marine Fire Alarm System", href: "/products/marine-fire-alarm-system" },
  { name: "Fire & Safety Electronics", href: "/products/fire-and-safety" },
]

export function Header({ initialCategories }: { initialCategories?: any[] }) {
  const pathname = usePathname()
  const router = useRouter()
  const isHome = pathname === "/"
  const [scrollState, setScrollState] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [categories, setCategories] = useState<any[]>(initialCategories || [])
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const searchContainerRef = useRef<HTMLDivElement>(null)

  const isScrolled = isHome ? scrollState : true

  useEffect(() => {
    const handleScroll = () => setScrollState(window.scrollY > 24)
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    if (!initialCategories || initialCategories.length === 0) {
      api.get("/categories").then((res) => setCategories(res.data || [])).catch(() => {})
    }
    return () => window.removeEventListener("scroll", handleScroll)
  }, [initialCategories])

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowResults(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Debounced live typeahead search
  useEffect(() => {
    const trimmed = searchQuery.trim()
    if (!trimmed) {
      setSearchResults([])
      return
    }
    const timer = setTimeout(() => {
      setIsSearching(true)
      fetch(`/api/products?q=${encodeURIComponent(trimmed)}`)
        .then((res) => res.json())
        .then((data) => {
          const list = Array.isArray(data) ? data : []
          setSearchResults(list.slice(0, 6))
          if (trimmed.length >= 3) {
            trackConversion("search", {
              search_term: trimmed,
              search_location: "header_typeahead",
              results_count: list.length,
            })
          }
          setIsSearching(false)
        })
        .catch(() => setIsSearching(false))
    }, 350)
    return () => clearTimeout(timer)
  }, [searchQuery])

  // Scroll locking for mobile menu
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset"
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isMenuOpen])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      trackConversion("search", {
        search_term: searchQuery.trim(),
        search_location: "header_submit",
        results_count: searchResults.length,
      })
      setShowResults(false)
      setIsMenuOpen(false)
      router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  if (pathname?.startsWith("/admin")) return null

  const normalizedDropdown = (() => {
    const seenHrefs = new Set<string>(CORE_MENU_CATEGORIES.map((c) => c.href))
    const dbItems = categories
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
        if (seenHrefs.has(item.href)) return false
        seenHrefs.add(item.href)
        return true
      })
    return [
      ...CORE_MENU_CATEGORIES,
      ...dbItems,
      { name: "Engine Room Automation Solutions", href: "/engine-room-automation-solutions" },
      { name: "Marine Fire Alarm Panel Hub", href: "/marine-fire-alarm-panel" },
      { name: "Obsolete Spares Sourcing", href: "/obsolete-marine-automation-parts" },
    ]
  })()

  const navLinks = [
    { name: "Home", href: "/" },
    {
      name: "About Us",
      href: "/about",
      dropdown: [
        { name: "About Corona Marine", href: "/about" },
        { name: "Testing & Warranty", href: "/warranty-and-testing" },
        { name: "Shipping & Export", href: "/shipping-and-export" },
        { name: "Sell Surplus Spares", href: "/sell-surplus-spares" },
      ],
    },
    { name: "Services", href: "/services" },
    {
      name: "Products",
      href: "/products",
      dropdown: normalizedDropdown,
    },
    { name: "Brands", href: "/brands" },
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
  ]

  return (
    <header
      className={`fixed left-0 right-0 z-[999] flex justify-center transition-all duration-400 ease-out px-2 sm:px-4 md:px-6 lg:px-8 ${
        isScrolled ? "top-2 md:top-5" : "top-0"
      }`}
    >
      <nav
        className={`w-full max-w-[1440px] border-2 transition-all duration-400 ease-out ${
          isScrolled
            ? "bg-white/97 backdrop-blur-xl border-primary-dark rounded-2xl md:rounded-full shadow-[0_12px_40px_rgba(14,42,71,0.16)] py-1.5 lg:py-2 px-3.5 sm:px-5 lg:px-9"
            : "bg-transparent border-transparent rounded-none py-2.5 lg:py-4 px-3.5 sm:px-5 lg:px-9"
        }`}
      >
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-between gap-4">
          {/* Logo Left */}
          <Link href="/" className="shrink-0 flex items-center" aria-label="Corona Marine Parts Home">
            <Logo variant={isScrolled ? "dark" : "white"} size="md" scrolled={isScrolled} />
          </Link>

          {/* Center Nav Links */}
          <div className="flex-1 min-w-0 flex items-center justify-center gap-2 xl:gap-4">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href)
              return (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={`group relative inline-flex items-center gap-1 px-3 xl:px-4 py-2.5 text-[14.5px] xl:text-[15.5px] font-bold whitespace-nowrap transition-colors duration-200 ${
                      isScrolled
                        ? isActive
                          ? "text-primary"
                          : "text-muted-foreground hover:text-primary"
                        : isActive
                          ? "text-white"
                          : "text-white/80 hover:text-white"
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.dropdown && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                    <span
                      className={`pointer-events-none absolute -bottom-0.5 left-1/2 -translate-x-1/2 rotate-[2deg] w-7 transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      <HeadlineCurve className="w-full h-2" />
                    </span>
                  </Link>

                  {link.dropdown && activeDropdown === link.name && (
                    <div className="absolute top-full left-0 pt-2.5 min-w-[250px] z-50">
                      <div className="bg-white border border-border rounded-xl shadow-[0_14px_45px_rgba(7,24,43,0.16)] py-2 overflow-hidden">
                        {link.dropdown.slice(0, 12).map((item, idx) => (
                          <Link
                            key={`${link.name}-${idx}-${item.href}`}
                            href={item.href}
                            onClick={() => setActiveDropdown(null)}
                            className="block px-4 py-2.5 text-[13px] font-semibold text-muted-foreground hover:text-primary hover:bg-primary/5 hover:pl-5 border-l-4 border-transparent hover:border-accent transition-all"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Right Inline Search + Social Icons */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div ref={searchContainerRef} className="relative">
              <form
                onSubmit={handleSearchSubmit}
                className={`flex items-center rounded-full px-4 py-2.5 border transition-all duration-300 ${
                  isScrolled
                    ? "bg-primary/5 border-border focus-within:bg-white focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15"
                    : "bg-white/12 border-white/25 backdrop-blur-sm focus-within:bg-white/20 focus-within:border-white/60"
                }`}
              >
                <Search className={`w-4 h-4 shrink-0 ${isScrolled ? "text-muted-foreground" : "text-white"}`} />
                <input
                  type="text"
                  placeholder="Search part #..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setShowResults(true)
                  }}
                  onFocus={() => {
                    if (searchQuery.trim()) setShowResults(true)
                  }}
                  aria-label="Search marine spare parts"
                  className={`ml-2 w-16 xl:w-28 focus:w-40 xl:focus:w-44 transition-all duration-300 bg-transparent border-none outline-none text-xs font-medium ${
                    isScrolled
                      ? "text-primary placeholder:text-muted-foreground"
                      : "text-white placeholder:text-white/75"
                  }`}
                />
              </form>

              {/* Live Search Results Dropdown */}
              {showResults && searchQuery.trim() && (
                <div className="absolute top-full right-0 mt-2.5 w-80 max-h-96 overflow-y-auto bg-white border border-border rounded-xl shadow-[0_16px_45px_rgba(7,24,43,0.18)] z-[1001]">
                  {isSearching ? (
                    <div className="p-4 text-center text-xs text-muted-foreground font-medium">
                      Searching catalog...
                    </div>
                  ) : searchResults.length > 0 ? (
                    <div className="divide-y divide-border">
                      {searchResults.map((product) => {
                        const thumb = getProductSeoImageUrl(product, 0) || product.image || ""
                        return (
                          <Link
                            key={product._id}
                            href={`/product/${getProductSlug(product)}`}
                            onClick={() => {
                              setShowResults(false)
                              setSearchQuery("")
                            }}
                            className="flex items-center gap-3 p-3 hover:bg-muted/60 transition-colors"
                          >
                            <div className="w-11 h-11 rounded-md bg-muted shrink-0 overflow-hidden flex items-center justify-center">
                              {thumb ? (
                                <img
                                  src={thumb}
                                  alt={product.title || "Marine spare part"}
                                  className="w-full h-full object-contain p-0.5"
                                />
                              ) : (
                                <Search className="w-4 h-4 text-muted-foreground" />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold text-primary truncate">{product.title}</p>
                              <p className="text-[11px] text-muted-foreground truncate">
                                {product.category?.name || "Marine Spares"}
                              </p>
                            </div>
                          </Link>
                        )
                      })}
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full p-2.5 text-center text-xs font-bold text-primary hover:bg-primary/5 transition-colors cursor-pointer"
                      >
                        View all results for &ldquo;{searchQuery.trim()}&rdquo; →
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 text-center text-xs text-muted-foreground">
                      No matching parts found.{" "}
                      <Link
                        href={`/contact?part=${encodeURIComponent(searchQuery.trim())}`}
                        onClick={() => setShowResults(false)}
                        className="text-accent font-bold underline"
                      >
                        Request sourcing
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            <a
              href={COMPANY_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Corona Marine Parts LinkedIn"
              className={`w-9 h-9 xl:w-10 xl:h-10 rounded-full flex items-center justify-center transition-colors ${
                isScrolled
                  ? "bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2]/20"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${COMPANY_INFO.email}`}
              onClick={() => trackConversion("email_click", { location: "header" })}
              aria-label="Email Corona Marine Parts"
              className={`w-9 h-9 xl:w-10 xl:h-10 rounded-full flex items-center justify-center transition-colors ${
                isScrolled
                  ? "bg-accent/15 text-accent-dark hover:bg-accent/25"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={DIRECT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("whatsapp_click", { location: "header" })}
              aria-label="WhatsApp Corona Marine Parts"
              className="w-9 h-9 xl:w-10 xl:h-10 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white shadow-[0_6px_18px_rgba(37,211,102,0.35)] hover:scale-105 flex items-center justify-center transition-all"
            >
              <WhatsappGlyph className="w-4 h-4 xl:w-5 xl:h-5" />
            </a>
          </div>
        </div>

        {/* Mobile / Tablet Navigation (Centered Logo, Left Hamburger) */}
        <div className="flex lg:hidden items-center justify-between relative min-h-[60px] sm:min-h-[68px]">
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              isScrolled ? "text-primary hover:bg-primary/5" : "text-white hover:bg-white/15"
            }`}
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex items-center" aria-label="Corona Marine Parts Home">
            <Logo variant={isScrolled ? "dark" : "white"} size="sm" scrolled={isScrolled} />
          </Link>

          <div className="flex items-center gap-1.5">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              onClick={() => trackConversion("email_click", { location: "header_mobile" })}
              aria-label="Email Corona Marine Parts"
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                isScrolled ? "text-primary hover:bg-primary/5" : "text-white hover:bg-white/15"
              }`}
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={DIRECT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("whatsapp_click", { location: "header_mobile" })}
              aria-label="WhatsApp Corona Marine Parts"
              className="w-9 h-9 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white shadow-[0_4px_14px_rgba(37,211,102,0.35)] flex items-center justify-center transition-all"
            >
              <WhatsappGlyph className="w-4 h-4" />
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Height Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-primary-dark/60 backdrop-blur-sm z-[1000] lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 left-0 bottom-0 w-[86%] max-w-sm bg-white z-[1001] shadow-2xl flex flex-col h-[100dvh] lg:hidden"
            >
              <div className="shrink-0 px-5 py-4 border-b border-border flex items-center justify-between">
                <Logo variant="dark" size="sm" />
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-muted text-primary transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Search */}
              <div className="px-5 pt-4 pb-2">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search part number, brand..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-full bg-muted/60 border border-border focus:border-primary focus:bg-white outline-none text-sm text-primary"
                  />
                </form>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href)
                  return (
                    <div key={link.name} className="space-y-1">
                      <Link
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`block px-3 py-2.5 rounded-lg text-sm font-bold transition-colors ${
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-foreground hover:bg-muted"
                        }`}
                      >
                        {link.name}
                      </Link>
                      {link.dropdown && (
                        <div className="ml-3 pl-3 border-l-2 border-accent/40 space-y-0.5 pb-1">
                          {link.dropdown.slice(0, 6).map((item, idx) => (
                            <Link
                              key={`m-${link.name}-${idx}`}
                              href={item.href}
                              onClick={() => setIsMenuOpen(false)}
                              className="block px-2 py-1.5 rounded-md text-xs font-medium text-muted-foreground hover:text-primary hover:bg-muted/60"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="shrink-0 p-5 border-t border-border bg-background space-y-3">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  onClick={() => trackConversion("email_click", { location: "mobile_menu" })}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary-light transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-accent text-white text-sm font-bold hover:bg-accent-dark transition-colors"
                >
                  <span>Request a Quote</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
