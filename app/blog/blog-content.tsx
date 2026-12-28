"use client"

import React, { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { Search, Calendar, ArrowRight } from "lucide-react"
import api from "@/lib/api"
import { MarineLoader } from "@/components/common/marine-loader"
import { PageHero } from "@/components/common/page-hero"
import { getBlogSlug } from "@/lib/utils"

export default function BlogContent({ initialBlogs }: { initialBlogs?: any[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [blogs, setBlogs] = useState<any[]>(initialBlogs || [])
  const [loading, setLoading] = useState(initialBlogs === undefined)

  useEffect(() => {
    if (initialBlogs !== undefined) return
    api
      .get("/blogs")
      .then((res) => setBlogs(res.data || []))
      .catch((error) => console.error("Error fetching blogs:", error))
      .finally(() => setLoading(false))
  }, [initialBlogs])

  const filteredBlogs = useMemo(() => {
    return blogs.filter(
      (blog) =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [searchTerm, blogs])

  if (loading) return <MarineLoader />

  return (
    <main className="min-h-screen bg-background pb-20">
      <PageHero
        title="Maritime Insights & Technical Guides"
        subtitle="Practical engineering guides on marine automation, nameplate identification, fire panels, ODME systems, and Alang shipyard sourcing."
        image="/hero-bg.webp"
      />

      {/* Floating Search Pill */}
      <div className="max-w-xl mx-auto -mt-7 px-5 relative z-20">
        <div className="relative bg-white rounded-full shadow-[0_12px_35px_rgba(14,42,71,0.14)] border border-border overflow-hidden">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-light" />
          <input
            type="text"
            placeholder="Search technical articles..."
            className="w-full pl-13 pr-6 py-4 outline-none text-sm font-medium text-primary bg-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mt-14">
        {filteredBlogs.length > 0 ? (
          <div className="space-y-12">
            {/* Featured Post Card */}
            <article className="bg-white rounded-2xl border border-border overflow-hidden marine-shadow grid lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 aspect-video lg:aspect-auto lg:h-full relative overflow-hidden bg-primary-dark">
                <img
                  src={filteredBlogs[0].image}
                  alt={filteredBlogs[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-7 sm:p-10">
                <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-wider mb-3">
                  <Calendar className="w-4 h-4" />
                  {new Date(filteredBlogs[0].date).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary mb-4 leading-snug">
                  {filteredBlogs[0].title}
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground mb-7 leading-relaxed">
                  {filteredBlogs[0].excerpt}
                </p>
                <Link
                  href={`/blog/${getBlogSlug(filteredBlogs[0])}`}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-primary hover:bg-primary-light text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* Articles Grid (Aarfa-marine signature card grid) */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBlogs.slice(1).map((blog) => (
                <article
                  key={blog._id}
                  className="group bg-white rounded-xl border border-border overflow-hidden flex flex-col hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(14,42,71,0.12)] transition-all duration-300"
                >
                  <div className="h-48 overflow-hidden bg-muted">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-accent text-xs font-bold mb-2.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(blog.date).toLocaleDateString()}
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-2.5 leading-snug group-hover:text-primary-light transition-colors">
                      <Link href={`/blog/${getBlogSlug(blog)}`}>{blog.title}</Link>
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed mb-5 flex-1">
                      {blog.excerpt}
                    </p>
                    <Link
                      href={`/blog/${getBlogSlug(blog)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-accent transition-colors"
                    >
                      <span>Read Full Guide</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-2xl border border-border">
            <h2 className="text-xl font-bold text-muted-foreground">
              No matching articles found.
            </h2>
          </div>
        )}

        {/* Helpful Resources Panel */}
        <div className="mt-14 p-7 md:p-10 bg-white rounded-2xl border border-border marine-shadow grid md:grid-cols-2 gap-8">
          <div className="space-y-2.5">
            <h2 className="text-lg font-extrabold text-primary">
              Practical Marine Technical Documentation
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our engineering notes help chief engineers, electro-technical officers (ETOs), and fleet superintendents identify exact PCB revisions, compare Kongsberg RCU/RIO modules, inspect marine electronics prior to installation, and prepare accurate RFQs for discontinued shipboard equipment from Alang, India.
            </p>
          </div>
          <div className="space-y-2.5">
            <h2 className="text-lg font-extrabold text-primary">
              Explore Catalog &amp; Sourcing Hubs
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Looking for a specific spare part right now? Browse our{" "}
              <Link href="/stock-list" className="text-primary font-bold underline hover:text-accent">
                Live Stock List
              </Link>
              , explore{" "}
              <Link href="/engine-room-automation-solutions" className="text-primary font-bold underline hover:text-accent">
                Engine Room Automation Solutions
              </Link>{" "}
              and{" "}
              <Link href="/products/engine-room-automation-system" className="text-primary font-bold underline hover:text-accent">
                Engine Room Automation System Spares
              </Link>
              , compare{" "}
              <Link href="/marine-fire-alarm-panel" className="text-primary font-bold underline hover:text-accent">
                Marine Fire Alarm Panel
              </Link>{" "}
              models, review{" "}
              <Link href="/kongsberg-rio-420-modules" className="text-primary font-bold underline hover:text-accent">
                Kongsberg RIO Modules
              </Link>
              , or{" "}
              <Link href="/contact" className="text-primary font-bold underline hover:text-accent">
                send a nameplate photo for quotation
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
