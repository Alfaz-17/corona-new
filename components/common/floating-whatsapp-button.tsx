"use client"

import React, { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { Mail, Phone, X } from "lucide-react"
import { COMPANY_INFO } from "@/lib/site-config"
import { trackConversion } from "@/lib/analytics"
import { cn } from "@/lib/utils"

// Scoped strictly to the navbar WhatsApp button and bottom-right floating menu
export const DIRECT_WHATSAPP_URL =
  "https://wa.me/919376502550?text=Hello%20Corona%20Marine%20Parts%2C%20I%20would%20like%20to%20enquire%20about%20marine%20spare%20parts."
export const DIRECT_CALL_URL = "tel:+919376502550"

export function WhatsappGlyph({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("fill-current", className)}
    >
      <path d="M16.001 3.2c-7.067 0-12.8 5.733-12.8 12.8 0 2.261.597 4.469 1.728 6.4L3.2 28.8l6.635-1.728a12.727 12.727 0 006.165 1.6h.001c7.067 0 12.8-5.733 12.8-12.8s-5.733-12.672-12.8-12.672zm0 23.253a10.44 10.44 0 01-5.333-1.493l-.384-.213-3.947 1.024 1.056-3.84-.251-.395a10.47 10.47 0 01-1.621-5.547c0-5.781 4.715-10.496 10.496-10.496s10.496 4.715 10.496 10.496-4.715 10.464-10.496 10.464zm5.717-7.765c-.309-.154-1.813-.896-2.093-.997-.28-.103-.485-.155-.691.154-.203.309-.794.997-.973 1.205-.18.206-.357.232-.666.077-.309-.154-1.305-.48-2.487-1.531-.919-.82-1.541-1.833-1.722-2.142-.18-.309-.019-.477.136-.631.141-.14.309-.36.463-.54.154-.18.206-.309.309-.514.103-.206.052-.386-.026-.54-.077-.154-.691-1.664-.947-2.28-.25-.6-.505-.517-.691-.526l-.59-.011c-.206 0-.54.077-.823.386-.283.309-1.08 1.057-1.08 2.577s1.107 2.989 1.26 3.197c.154.206 2.179 3.328 5.28 4.66.739.319 1.315.509 1.764.651.741.236 1.414.203 1.944.123.593-.088 1.813-.741 2.07-1.457.257-.714.257-1.326.18-1.457-.074-.128-.28-.206-.589-.36z" />
    </svg>
  )
}

export const FloatingWhatsappButton = () => {
  const pathname = usePathname()
  const isProductPage = pathname?.startsWith("/product/")
  const isAdmin = pathname?.startsWith("/admin")

  const [isOpen, setIsOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("cm-contact-dial", { detail: { open: isOpen } })
    )
  }, [isOpen])

  useEffect(() => {
    const handleChatEvent = (event: Event) => {
      const detail = (event as CustomEvent<{ open?: boolean }>).detail
      const nextChatOpen = Boolean(detail?.open)
      setChatOpen(nextChatOpen)
      if (nextChatOpen) {
        setIsOpen(false)
      }
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false)
      }
    }

    window.addEventListener("cm-ai-chat", handleChatEvent)
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)

    return () => {
      window.removeEventListener("cm-ai-chat", handleChatEvent)
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [])

  if (isAdmin) return null

  return (
    <div
      ref={containerRef}
      className={cn(
        "fixed right-4 sm:right-6 z-[991] flex flex-col items-end pointer-events-none transition-all duration-200",
        isProductPage ? "bottom-20 lg:bottom-6" : "bottom-4 sm:bottom-6",
        chatOpen ? "opacity-0 scale-90" : "opacity-100 scale-100"
      )}
    >
      {/* Expanded Speed-Dial Actions (collapsed from layout when closed so it never blocks controls above) */}
      {isOpen && !chatOpen && (
        <div className="flex flex-col items-end gap-3 mb-3.5 pointer-events-auto animate-in fade-in slide-in-from-bottom-2 duration-200">
          {/* Email Us */}
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            onClick={() => {
              trackConversion("email_click", { location: "floating_menu" })
              setIsOpen(false)
            }}
            className="group flex items-center gap-3"
            aria-label="Email Us"
          >
            <span className="bg-white text-primary font-extrabold text-xs sm:text-sm px-4 py-2 rounded-full shadow-[0_6px_20px_rgba(7,24,43,0.18)] border border-border/60 whitespace-nowrap transition-transform group-hover:-translate-x-0.5">
              Email Us
            </span>
            <span className="w-12 h-12 rounded-md bg-[#FF5252] group-hover:bg-[#E84545] shadow-[0_8px_22px_rgba(255,82,82,0.35)] flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#607D8B] shadow-sm">
                <Mail className="w-4 h-4 fill-current text-[#607D8B]" />
              </span>
            </span>
          </a>

          {/* Call Us */}
          <a
            href={DIRECT_CALL_URL}
            onClick={() => {
              trackConversion("phone_click", { location: "floating_menu" })
              setIsOpen(false)
            }}
            className="group flex items-center gap-3"
            aria-label="Call Us"
          >
            <span className="bg-white text-primary font-extrabold text-xs sm:text-sm px-4 py-2 rounded-full shadow-[0_6px_20px_rgba(7,24,43,0.18)] border border-border/60 whitespace-nowrap transition-transform group-hover:-translate-x-0.5">
              Call Us
            </span>
            <span className="w-12 h-12 rounded-md bg-[#00BFA5] group-hover:bg-[#00A892] shadow-[0_8px_22px_rgba(0,191,165,0.35)] flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#607D8B] shadow-sm">
                <Phone className="w-4 h-4 fill-current text-[#607D8B]" />
              </span>
            </span>
          </a>

          {/* WhatsApp */}
          <a
            href={DIRECT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackConversion("whatsapp_click", { location: "floating_menu" })
              setIsOpen(false)
            }}
            className="group flex items-center gap-3"
            aria-label="Chat on WhatsApp"
          >
            <span className="bg-white text-primary font-extrabold text-xs sm:text-sm px-4 py-2 rounded-full shadow-[0_6px_20px_rgba(7,24,43,0.18)] border border-border/60 whitespace-nowrap transition-transform group-hover:-translate-x-0.5">
              WhatsApp
            </span>
            <span className="w-12 h-12 rounded-md bg-[#25D366] group-hover:bg-[#1FB858] shadow-[0_8px_22px_rgba(37,211,102,0.35)] flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#607D8B] shadow-sm">
                <WhatsappGlyph className="w-5 h-5 text-[#607D8B]" />
              </span>
            </span>
          </a>
        </div>
      )}

      {/* Main Bottom Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        disabled={chatOpen}
        tabIndex={chatOpen ? -1 : 0}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close quick contact options" : "Open WhatsApp and quick contact options"}
        className={cn(
          "w-14 h-14 rounded-full text-white flex items-center justify-center transition-all duration-300 cursor-pointer hover:scale-105",
          chatOpen ? "pointer-events-none" : "pointer-events-auto",
          isOpen
            ? "bg-[#5B68DF] hover:bg-[#4C59CE] shadow-[0_12px_30px_rgba(91,104,223,0.42)]"
            : "bg-[#25D366] hover:bg-[#1FB858] shadow-[0_12px_32px_rgba(37,211,102,0.38)] border border-white/25"
        )}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <WhatsappGlyph className="w-7 h-7" />
        )}
      </button>
    </div>
  )
}
