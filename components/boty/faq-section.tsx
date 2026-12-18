"use client"

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqEntry } from '@/lib/seo-faqs';

interface FaqSectionProps {
  faqs: FaqEntry[];
  eyebrow?: string;
  heading?: string;
  compact?: boolean;
}

export function FaqSection({
  faqs,
  eyebrow = 'Frequently Asked Questions',
  heading = 'Common Buyer Questions',
  compact = false,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className={compact ? 'mt-20 pt-16 border-t border-border' : 'py-20 bg-white border-t border-border/50'}>
      <div className={compact ? 'max-w-4xl' : 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'}>
        <div className={compact ? 'mb-8' : 'text-center mb-12'}>
          <span className="text-[10px] tracking-[0.3em] uppercase text-accent font-bold block mb-2">
            {eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary uppercase tracking-tight">
            {heading}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="border border-border bg-background/40">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="text-sm sm:text-base font-bold text-primary">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-accent shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
