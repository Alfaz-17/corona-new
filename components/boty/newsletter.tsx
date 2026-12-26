"use client"

import React, { useState } from "react"
import { ArrowRight, Check } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
    }
  }

  return (
    <section className="py-14 md:py-20 bg-background">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-primary px-6 py-10 sm:px-10 sm:py-14 text-center text-white relative overflow-hidden marine-shadow-lg">
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(201,162,77,0.22) 0%, transparent 70%)" }}
          />
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent-soft block mb-2">
              Stock Alerts
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
              Get Inventory Updates
            </h2>
            <p className="text-sm sm:text-base text-white/80 mb-8 leading-relaxed">
              Receive new marine automation stock lists and hard-to-find part availability updates directly in your inbox.
            </p>

            {isSubscribed ? (
              <div className="inline-flex items-center gap-2.5 bg-white/15 backdrop-blur-sm px-6 py-3 rounded-full border border-white/25">
                <Check className="w-5 h-5 text-accent-soft" />
                <span className="text-white font-bold text-sm">Subscribed Successfully</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="flex-1 rounded-full bg-white border border-white px-5 py-3.5 text-primary placeholder:text-muted-foreground text-sm font-medium outline-none focus:ring-2 focus:ring-accent"
                  required
                />
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent-dark text-white px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg transition-all cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}

            <p className="text-xs text-white/55 mt-5">
              No spam. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
