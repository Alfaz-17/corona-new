"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { OrderForm } from "@/components/order-form"

const POPUP_DELAY_MS = 6000
const SESSION_KEY = "cm_timed_quote_popup_shown"

export function TimedQuotePopup() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [context, setContext] = useState<{
    productId?: string
    productTitle?: string
    partNumber?: string
  }>({})
  const triggeredRef = useRef(false)

  const hasSeenPopup = () => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === "1"
    } catch {
      return false
    }
  }

  const markSeenPopup = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1")
    } catch {
      // Ignore storage access restrictions
    }
  }

  useEffect(() => {
    if (typeof window === "undefined") return
    if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/contact")) {
      return
    }
    if (triggeredRef.current || hasSeenPopup()) {
      return
    }

    const timer = window.setTimeout(() => {
      if (triggeredRef.current || hasSeenPopup()) return

      // Skip auto-pop if the visitor already opened a quote modal on the page
      if (document.querySelector('[data-quote-modal-open="true"]')) return

      const mainEl = document.querySelector("main")
      const productId = mainEl?.getAttribute("data-product-id") || undefined
      const productTitle = mainEl?.getAttribute("data-product-title") || undefined
      const partNumber = mainEl?.getAttribute("data-part-number") || undefined

      let resolvedTitle = productTitle
      if (!resolvedTitle && pathname !== "/") {
        const h1Text = document.querySelector("main h1")?.textContent?.trim()
        if (h1Text && h1Text.length <= 140) {
          resolvedTitle = h1Text
        }
      }

      setContext({
        productId,
        productTitle: resolvedTitle,
        partNumber,
      })
      triggeredRef.current = true
      markSeenPopup()
      setOpen(true)
    }, POPUP_DELAY_MS)

    return () => window.clearTimeout(timer)
  }, [pathname])

  if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/contact")) {
    return null
  }

  return (
    <OrderForm
      hideTrigger
      controlledOpen={open}
      onControlledOpenChange={setOpen}
      productId={context.productId}
      productTitle={context.productTitle}
      partNumber={context.partNumber}
      modalBadge="20+ Supplier Partnerships"
      modalTitle="Need Urgent Marine Spare Parts?"
      modalSubtitle="Fill out this form — we will quote within 24 hours through our 20+ global supplier partnerships."
      submitLabel="Get Quote Within 24 Hours"
    />
  )
}
