"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ChevronLeft, Calendar, User, Share2 } from "lucide-react"
import { ProductCard } from "@/components/product-card"

export default function BlogDetailContent({
  blog,
  matchedProducts = [],
  otherGuides = [],
}: {
  blog: any
  matchedProducts?: any[]
  otherGuides?: Array<{ slug: string; title: string; shortLabel: string }>
}) {
  const [subEmail, setSubEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  return (
    <main className="min-h-screen bg-background pb-20">
      {/* Article Hero */}
      <header className="relative min-h-[420px] md:min-h-[480px] flex items-end pt-36 pb-14 overflow-hidden bg-primary-dark">
        <div className="absolute inset-0 z-0">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(7,24,43,0.95) 0%, rgba(14,42,71,0.72) 55%, rgba(7,24,43,0.6) 100%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-4xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-accent-soft mb-6 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Back to Articles
            </Link>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
              {blog.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-white/75 text-xs font-semibold border-t border-white/15 pt-5">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent" />
                {new Date(blog.date).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-accent" />
                Corona Marine Technical Team
              </div>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    navigator.clipboard.writeText(window.location.href)
                    alert("Article link copied!")
                  }
                }}
                className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-accent" />
                Copy Link
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <article className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mt-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-2xl border border-border p-6 sm:p-10 marine-shadow">
              <div className="bg-background rounded-xl p-6 border-l-4 border-accent mb-8 text-base sm:text-lg font-medium text-primary leading-relaxed">
                {blog.excerpt}
              </div>

              <div
                className="prose prose-base sm:prose-lg max-w-none prose-headings:text-primary prose-headings:font-extrabold prose-headings:tracking-tight prose-p:text-muted-foreground prose-p:leading-relaxed prose-strong:text-primary prose-a:text-primary prose-a:font-semibold hover:prose-a:text-accent"
                dangerouslySetInnerHTML={{
                  __html:
                    blog.content ||
                    `<p>${blog.excerpt}</p><p>Stay tuned for the full technical analysis and industry breakdown from our engineering division.</p>`,
                }}
              />
            </div>

            {/* Related Resources */}
            <div className="p-6 bg-white rounded-xl border border-border marine-shadow">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-primary mb-3">
                Related Resources
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {(Array.isArray(blog.relatedLinks) && blog.relatedLinks.length > 0
                  ? blog.relatedLinks
                  : [
                      { label: "Marine Spare Parts Inventory", href: "/products" },
                      { label: "Marine Automation Modules", href: "/products/marine-automation" },
                      { label: "Browse by Brand", href: "/brands" },
                      { label: "Request a Part Quote", href: "/contact" },
                    ]
                ).map((item: { label: string; href: string }) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-3.5 py-2 rounded-lg bg-background border border-border text-xs font-bold text-primary hover:border-accent hover:text-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Matched Products */}
            {matchedProducts.length > 0 && (
              <section className="pt-4">
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent block mb-1.5">
                  Verified In-Stock Spares
                </span>
                <h2 className="text-2xl font-extrabold text-primary mb-6">
                  Marine Spare Parts Covered in This Guide ({matchedProducts.length})
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
                  {matchedProducts.map((product) => (
                    <ProductCard key={product._id} product={product} tone="light" />
                  ))}
                </div>
              </section>
            )}

            {/* More Guides */}
            {otherGuides.length > 0 && (
              <div className="p-6 bg-white rounded-xl border border-border marine-shadow">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-primary mb-4">
                  More Marine Engineering Guides
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {otherGuides.map((g) => (
                    <Link
                      key={g.slug}
                      href={`/blog/${g.slug}`}
                      className="p-3.5 rounded-lg bg-background border border-border hover:border-primary text-xs font-semibold text-primary hover:text-accent transition-colors"
                    >
                      {g.title} →
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Author / CTA Bar */}
            <div className="p-6 rounded-2xl bg-primary-dark text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent text-white flex items-center justify-center font-extrabold shrink-0">
                  CM
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Corona Marine Parts</h4>
                  <p className="text-xs text-white/70">
                    Bhavnagar, India · 24h Air Export to Singapore, USA &amp; Global Ports
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
              >
                Request Part Availability
              </Link>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="p-7 bg-primary-dark text-white rounded-2xl border border-primary-light/30 shadow-lg space-y-4">
              <span className="inline-block px-2.5 py-1 rounded bg-white/10 text-[11px] font-bold uppercase tracking-wider text-accent-soft">
                24h Worldwide Air Dispatch
              </span>
              <h3 className="text-lg font-extrabold leading-snug">
                Need In-Stock Spares in Singapore, USA, or Your Next Port?
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Stocked spares ship within 24 hours from India via DHL, FedEx, or air freight to Singapore (PSA), US ports (Houston, New Orleans, Savannah, Seattle), Dubai, and Rotterdam.
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                {Array.isArray(blog.relatedLinks) && blog.relatedLinks[0] && (
                  <Link
                    href={blog.relatedLinks[0].href}
                    className="w-full py-3 px-4 rounded-lg bg-accent hover:bg-accent-dark text-white text-xs font-bold uppercase tracking-wider text-center transition-colors"
                  >
                    {blog.relatedLinks[0].label} →
                  </Link>
                )}
                <Link
                  href="/contact"
                  className="w-full py-3 px-4 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold uppercase tracking-wider text-center transition-colors"
                >
                  Send Part # / Nameplate Photo
                </Link>
              </div>
            </div>

            <div className="p-7 bg-white rounded-2xl border border-border marine-shadow">
              <h3 className="text-lg font-extrabold text-primary mb-2">Stock Alerts</h3>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                Subscribe for new marine automation stock updates and technical guides.
              </p>
              {subscribed ? (
                <p className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                  Subscribed successfully.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (subEmail) {
                      setSubscribed(true)
                      setSubEmail("")
                    }
                  }}
                  className="space-y-3"
                >
                  <input
                    type="email"
                    required
                    value={subEmail}
                    onChange={(e) => setSubEmail(e.target.value)}
                    placeholder="Work email address"
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border outline-none focus:border-primary text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-primary hover:bg-primary-light text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>
      </article>
    </main>
  )
}
