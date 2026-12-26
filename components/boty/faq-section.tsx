"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { FaqEntry } from "@/lib/seo-faqs"

interface FaqSectionProps {
  faqs: FaqEntry[]
  eyebrow?: string
  heading?: string
  compact?: boolean
  split?: boolean
}

export function FaqSection({
  faqs,
  eyebrow = "Frequently Asked Questions",
  heading = "Common Buyer Questions",
  compact = false,
  split = false,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  if (!faqs || faqs.length === 0) return null

  const accordionList = (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx
        return (
          <div
            key={faq.question}
            className="rounded-lg border border-border bg-white overflow-hidden transition-shadow hover:shadow-sm"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
            >
              <span className="text-sm sm:text-[15px] font-bold text-primary leading-snug">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-accent shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border/60 pt-3">
                {faq.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )

  if (split) {
    return (
      <section className="py-14 md:py-20 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Intro Column (Aarfa-marine signature 5/7 split) */}
            <div className="md:col-span-5">
              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary-light block mb-3">
                Alang Shipyard Sourcing &amp; Quality Assurance
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-[2.1rem] font-extrabold text-primary leading-tight mb-4">
                New, Unused Surplus &amp; Used Marine Electronics from Alang
              </h2>
              <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed mb-6">
                Corona Marine Parts supplies marine automation modules, PLC/I/O cards, fire detection panels, sensors, and ship machinery spares from Bhavnagar, Gujarat, near the Alang shipbreaking yard. Every stocked order dispatches within 24 hours with a 30-day return &amp; replacement policy and clear condition grading stated on your written quote.
              </p>
              <div className="flex flex-wrap gap-5">
                <Link
                  href="/products/marine-automation"
                  className="text-sm font-bold text-primary hover:text-accent hover:underline transition-colors"
                >
                  Marine Automation Spares →
                </Link>
                <Link
                  href="/blog"
                  className="text-sm font-bold text-primary hover:text-accent hover:underline transition-colors"
                >
                  Read Technical Guides →
                </Link>
              </div>
            </div>

            {/* Right Accordion Column */}
            <div className="md:col-span-7">
              <h3 className="text-xl font-bold text-primary mb-5">{heading}</h3>
              {accordionList}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      className={
        compact
          ? "mt-16 pt-12 border-t border-border"
          : "py-14 md:py-20 bg-white border-t border-border"
      }
    >
      <div className={compact ? "max-w-4xl" : "max-w-4xl mx-auto px-5 sm:px-6 lg:px-8"}>
        <div className={compact ? "mb-7" : "text-center mb-10"}>
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-light block mb-2">
            {eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
            {heading}
          </h2>
        </div>
        {accordionList}
      </div>
    </section>
  )
}
