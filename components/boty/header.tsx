"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Search, ChevronDown, ArrowRight, Mail, Linkedin, Phone } from "lucide-react"
import api from "@/lib/api"
import { motion, AnimatePresence } from "framer-motion"
import { Logo } from "@/components/common/logo"
import { COMPANY_INFO } from "@/lib/site-config"
import { getCategorySeoProfile } from "@/lib/category-seo"
import { getCategorySlug } from "@/lib/utils"

const CORE_MENU_CATEGORIES = [
  { name: "Marine Automation", href: "/products/marine-automation", description: "PLC, I/O and control units." },
  { name: "PLC & I/O Modules", href: "/products/plc-and-io-modules", description: "Ship remote I/O and CPU racks." },
  { name: "Control Modules", href: "/products/marine-automation-control-modules", description: "Generator, AVR & process units." },
  { name: "Sensors & Transmitters", href: "/products/marine-automation-sensors", description: "Pressure, angle & temperature." },
  { name: "PCB Cards", href: "/products/pcb-cards", description: "Ship control circuit boards." },
  { name: "Marine Control Panels", href: "/products/marine-control-panels", description: "Alarm and operator consoles." },
  { name: "Engine Alarms", href: "/products/engine-alarms", description: "RPM, exhaust & alarm systems." },
  { name: "Fire & Safety Electronics", href: "/products/fire-and-safety", description: "Fire detection and safety spares." },
];

export function Header({ initialCategories }: { initialCategories?: any[] }) {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [categories, setCategories] = useState<any[]>(initialCategories || [])
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    
    const fetchData = async () => {
      if (initialCategories && initialCategories.length > 0) return;
      try {
        const catRes = await api.get("/categories")
        setCategories(catRes.data)
      } catch (err) {
        console.error("Navigation data fetch failed:", err)
      }
    }
    
    fetchData()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [initialCategories])

  // Scroll locking for mobile menu
  useEffect(() => {
    if (isMenuOpen || isSearchOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen, isSearchOpen])

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('q');
    if (query) {
      window.location.href = `/products?q=${encodeURIComponent(query.toString())}`;
    }
  };

  if (pathname?.startsWith("/admin")) return null;

  const normalizedDropdown = (() => {
    const seenHrefs = new Set<string>(CORE_MENU_CATEGORIES.map((c) => c.href));
    const dbItems = categories
      .map((cat) => {
        const rawSlug = getCategorySlug(cat);
        const profile = getCategorySeoProfile(rawSlug || cat.name || "", cat.name);
        const hrefSlug = rawSlug && !/alaram/i.test(rawSlug) ? rawSlug : profile.slug;
        const href = `/products/${hrefSlug}`;
        return {
          name: profile.name === "Automation" ? "Marine Automation" : profile.name,
          href,
          description: cat.description || "Essential marine inventory.",
        };
      })
      .filter((item) => {
        if (seenHrefs.has(item.href)) return false;
        seenHrefs.add(item.href);
        return true;
      });
    return [
      ...CORE_MENU_CATEGORIES,
      ...dbItems,
      { name: "Obsolete Spares Sourcing", href: "/obsolete-marine-automation-parts", description: "Discontinued ship electronics." },
      { name: "Live Stock List", href: "/stock-list", description: "Search active part numbers." },
    ];
  })();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { 
      name: "Products", 
      href: "/products",
      dropdown: normalizedDropdown,
    },
    { 
      name: "Brands", 
      href: "/brands" 
    },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" }
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav 
        className={`max-w-full mx-auto px-6 lg:px-12 marine-transition border-b bg-primary/95 backdrop-blur-2xl border-white/10 py-5 ${
          (isScrolled || !isHome)
            ? "shadow-[0_4px_30px_rgba(0,0,0,0.3)]" 
            : "shadow-[0_4px_20px_rgba(0,0,0,0.18)]"
        }`}
      >
        <div className="flex items-center justify-between h-[50px] relative">
          {/* Mobile menu button & Search */}
          <div className="flex items-center gap-4 lg:hidden">
            <button
              type="button"
              className="p-2 text-white hover:text-accent marine-transition"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Toggle menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button
              type="button"
              className="p-2 text-white hover:text-accent marine-transition"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Desktop Navigation - Left Group */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.slice(0, 3).map((link) => (
              <div 
                key={link.name}
                className="relative group"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/80 hover:text-white marine-transition flex items-center gap-2"
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className="w-3 h-3 opacity-50" />}
                </Link>

                {link.dropdown && activeDropdown === link.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 pt-12 w-80 z-50"
                  >
                    <div className="bg-white border border-border shadow-2xl p-6 backdrop-blur-xl bg-white/95">
                      <div className="space-y-3">
                        {link.dropdown.slice(0, 12).map((item: any, idx: number) => (
                          <Link 
                            key={`${link.name}-${idx}-${item.name}`} 
                            href={item.href}
                            className="block text-sm font-bold text-primary hover:text-accent transition-colors py-1"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Logo - Centered */}
          <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center justify-center h-32">
            <Link href="/" className="flex items-center">
              <Logo variant="white" size="md" />
            </Link>
          </div>

          {/* Desktop Navigation - Right Group */}
          <div className="flex items-center gap-10">
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.slice(3).map((link) => (
                <div 
                  key={link.name}
                  className="relative group"
                  onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/80 hover:text-white marine-transition flex items-center gap-2"
                  >
                    {link.name}
                    {link.dropdown && <ChevronDown className="w-3 h-3 opacity-50" />}
                  </Link>

                  {link.dropdown && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full right-0 pt-12 w-80 z-50"
                    >
                      <div className="bg-white border border-border shadow-2xl p-6 backdrop-blur-xl bg-white/95">
                        <div className="space-y-3">
                          {link.dropdown.slice(0, 12).map((item: any, idx: number) => (
                            <Link 
                              key={`${link.name}-${idx}-${item.name}`} 
                              href={item.href}
                              className="block text-sm font-bold text-primary hover:text-accent transition-colors py-1"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              ))}
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="text-white/80 hover:text-accent marine-transition"
                aria-label="Open search"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Search Overlay */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-0 bg-primary z-[100] px-6 lg:px-12 flex items-center"
            >
              <form onSubmit={handleSearch} className="w-full max-w-4xl mx-auto flex items-center gap-6">
                <Search className="w-6 h-6 text-accent" />
                <input 
                  autoFocus
                  name="q"
                  placeholder="SEARCH FOR MARINE SPARE PARTS (e.g. Siemens PLC, Yanmar Engine...)" 
                  className="flex-1 bg-transparent border-none text-white text-sm lg:text-base font-bold uppercase tracking-widest placeholder:text-white/30 focus:outline-none"
                />
                <button 
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 text-white/50 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* High-Fidelity Mobile Sidebar */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-[60] lg:hidden"
              />
              
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-white z-[70] shadow-2xl lg:hidden flex flex-col h-screen"
              >
                <div className="shrink-0 p-8 border-b border-border flex items-center justify-between bg-card/10">
                  <h2 className="font-serif text-xl tracking-widest uppercase text-primary">
                    Corona <span className="text-accent italic">Marine Parts</span>
                  </h2>
                  <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-muted transition-colors">
                    <X className="w-6 h-6 text-primary" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-8 py-10 space-y-10 custom-scrollbar">
                  <div className="space-y-8">
                    {navLinks.map((link) => (
                      <div key={link.name} className="space-y-4">
                        <Link
                          href={link.href}
                          className="text-sm font-black uppercase tracking-[0.3em] text-primary hover:text-accent transition-colors block"
                          onClick={() => !link.dropdown && setIsMenuOpen(false)}
                        >
                          {link.name}
                        </Link>
                        
                        {link.dropdown && link.dropdown.length > 0 && (
                          <div className="pl-4 border-l border-border/60 space-y-4">
                            {link.dropdown.slice(0, 6).map((item: any, idx: number) => (
                              <Link
                                key={`mobile-${link.name}-${idx}-${item.name}`}
                                href={item.href}
                                className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary block"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="pt-10 border-t border-border mt-auto">
                    <h3 className="text-[9px] font-bold uppercase tracking-[0.4em] text-accent mb-6 font-mono">Operations</h3>
                    <div className="space-y-6">
                      <a href="tel:+919376502550" className="flex items-center gap-4 group">
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                          <Phone className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-bold text-primary">+91 93765 02550</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 p-8 border-t border-border bg-card/5">
                   <div className="flex items-center gap-6 justify-center">
                      <a href={`mailto:${COMPANY_INFO.email}`} aria-label="Email Corona Marine Parts" className="p-2 text-primary hover:text-accent transition-colors"><Mail className="w-5 h-5" /></a>
                      <button type="button" onClick={() => window.open(COMPANY_INFO.linkedin, '_blank', 'noopener,noreferrer')} aria-label="LinkedIn - Corona Marine Parts" className="p-2 text-primary hover:text-accent transition-colors cursor-pointer"><Linkedin className="w-5 h-5" /></button>
                   </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <div 
          className={`absolute bottom-0 left-0 right-0 h-[2px] marine-transition ${
            (isScrolled || !isHome) ? "bg-gradient-to-r from-transparent via-accent to-transparent opacity-100" : "bg-white/10 opacity-0"
          }`} 
        />
      </nav>
    </header>
  )
}
