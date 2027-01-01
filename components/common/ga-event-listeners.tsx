"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { trackConversion } from "@/lib/analytics"

export function GaEventListeners() {
  const pathname = usePathname()

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return

    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!anchor) return

      const rawHref = anchor.getAttribute("href") || ""
      if (!rawHref) return

      let parsedUrl: URL | null = null
      try {
        parsedUrl = new URL(rawHref, window.location.origin)
      } catch {
        return
      }

      if (/(^|\.)linkedin\.com$/i.test(parsedUrl.hostname)) {
        trackConversion("linkedin_click", {
          link_url: parsedUrl.href,
          location: pathname || "/",
        })
        return
      }

      if (
        parsedUrl.origin === window.location.origin &&
        parsedUrl.pathname === "/contact" &&
        (parsedUrl.searchParams.has("part") ||
          /quote|stock|enquiry|inquire|availability/i.test(anchor.textContent || ""))
      ) {
        trackConversion("product_enquiry_click", {
          destination: parsedUrl.pathname + parsedUrl.search,
          part_number: parsedUrl.searchParams.get("part") || undefined,
          link_text: anchor.textContent?.trim()?.slice(0, 120) || undefined,
          location: pathname || "/",
        })
      }
    }

    document.addEventListener("click", handleDocumentClick)
    return () => document.removeEventListener("click", handleDocumentClick)
  }, [pathname])

  return null
}
