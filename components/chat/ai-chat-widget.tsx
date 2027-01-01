"use client"

import React, { useState, useRef, useEffect } from "react"
import { usePathname } from "next/navigation"
import { Headset, X, Send, Bot, User as UserIcon, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { trackConversion } from "@/lib/analytics"

type Message = {
  role: "user" | "model"
  content: string
}

const INITIAL_MESSAGE: Message = {
  role: "model",
  content:
    "Hello! I am the Corona Marine technical assistant. Ask me to search part numbers, compare Kongsberg modules (`RCU502` / `RMP420` / `RDIOR420`), check marine fire alarm panels, or verify shipping & return terms.",
}

const QUICK_PROMPTS = [
  "Find Kongsberg RCU502 / RMP420",
  "RMP420 vs RDIOR420 difference",
  "Marine fire alarm panels",
  "Shipping & 30-day return policy",
]

function renderInlineMarkdown(text: string, keyPrefix: string) {
  const tokenRegex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`)/g
  const parts: React.ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }

    if (match[2] && match[3]) {
      const href = match[3]
      const isExternal = /^https?:\/\//i.test(href)
      parts.push(
        isExternal ? (
          <a
            key={`${keyPrefix}-a-${match.index}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline font-semibold hover:text-accent transition-colors"
          >
            {match[2]}
          </a>
        ) : (
          <Link
            key={`${keyPrefix}-link-${match.index}`}
            href={href}
            className="text-primary underline font-semibold hover:text-accent transition-colors"
          >
            {match[2]}
          </Link>
        )
      )
    } else if (match[4]) {
      parts.push(
        <strong key={`${keyPrefix}-b-${match.index}`} className="font-bold text-primary">
          {match[4]}
        </strong>
      )
    } else if (match[5]) {
      parts.push(
        <code
          key={`${keyPrefix}-c-${match.index}`}
          className="px-1.5 py-0.5 rounded bg-background border border-border font-mono text-[12px] font-semibold text-primary"
        >
          {match[5]}
        </code>
      )
    }

    lastIndex = match.index + match[0].length
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }

  return parts.length > 0 ? parts : text
}

function RichMessageContent({ content }: { content: string }) {
  const lines = content.split(/\r?\n/)
  return (
    <div className="space-y-1.5 leading-relaxed">
      {lines.map((line, idx) => {
        const trimmed = line.trim()
        if (!trimmed) return <div key={`sp-${idx}`} className="h-1" />
        return (
          <p key={`ln-${idx}`} className="break-words">
            {renderInlineMarkdown(line, `l-${idx}`)}
          </p>
        )
      })}
    </div>
  )
}

export function AiChatWidget() {
  const pathname = usePathname()
  const isProductPage = pathname?.startsWith("/product/")
  const isAdmin = pathname?.startsWith("/admin")

  const [isOpen, setIsOpen] = useState(false)
  const [contactDialOpen, setContactDialOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isOpen])

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("cm-ai-chat", { detail: { open: isOpen } })
    )
  }, [isOpen])

  useEffect(() => {
    const handleContactDial = (event: Event) => {
      const detail = (event as CustomEvent<{ open?: boolean }>).detail
      setContactDialOpen(Boolean(detail?.open))
    }
    window.addEventListener("cm-contact-dial", handleContactDial)
    return () => window.removeEventListener("cm-contact-dial", handleContactDial)
  }, [])

  if (isAdmin) return null

  const sendText = async (rawText: string) => {
    const userMessage = rawText.trim()
    if (!userMessage || isLoading) return

    const updatedHistory: Message[] = [...messages, { role: "user", content: userMessage }]
    trackConversion("ai_chat_message", {
      query_text: userMessage.slice(0, 100),
      page_path: pathname || "/",
    })
    setInput("")
    setMessages(updatedHistory)
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedHistory }),
      })

      if (!response.ok) throw new Error("Failed to send message")

      const data = await response.json()
      setMessages((prev) => [...prev, { role: "model", content: data.content }])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content:
            "I could not connect right now. Please share your part number via our [Quote Form](/contact) or email sales@coronamarineparts.com.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault()
    sendText(input)
  }

  const handleReset = () => {
    if (isLoading) return
    setMessages([INITIAL_MESSAGE])
  }

  return (
    <>
      {/* Floating Button (stacked cleanly above the floating WhatsApp contact button) */}
      <button
        type="button"
        onClick={() => {
          trackConversion("ai_chat_open", { page_path: pathname || "/" })
          setIsOpen(true)
        }}
        disabled={isOpen || contactDialOpen}
        tabIndex={isOpen || contactDialOpen ? -1 : 0}
        className={cn(
          "fixed right-4 sm:right-6 z-[992] w-14 h-14 bg-primary hover:bg-primary-light text-white rounded-full shadow-[0_12px_32px_rgba(7,24,43,0.3)] border border-accent/40 flex items-center justify-center hover:scale-105 transition-all duration-300 cursor-pointer",
          isProductPage ? "bottom-[9.25rem] lg:bottom-[5.75rem]" : "bottom-[5.25rem] sm:bottom-[5.75rem]",
          isOpen || contactDialOpen ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100 pointer-events-auto"
        )}
        aria-label="Open Marine Technical AI Assistant"
      >
        <Headset className="w-6 h-6 text-accent-soft" />
      </button>

      {/* Chat Window */}
      <div
        className={cn(
          "fixed right-3 sm:right-6 z-[995] w-[calc(100vw-24px)] sm:w-[400px] h-[580px] flex flex-col shadow-2xl transition-all duration-300 transform origin-bottom-right rounded-2xl overflow-hidden border border-border bg-white",
          isProductPage
            ? "bottom-20 lg:bottom-6 max-h-[calc(100dvh-12rem)] lg:max-h-[calc(100dvh-11rem)]"
            : "bottom-4 sm:bottom-6 max-h-[calc(100dvh-8.5rem)] sm:max-h-[calc(100dvh-9rem)] lg:max-h-[calc(100dvh-11rem)]",
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="bg-primary-dark text-white px-4 py-3.5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white/10 border border-accent/40 flex items-center justify-center">
              <Bot className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm leading-tight tracking-wide">
                Corona Marine Technical AI
              </h3>
              <span className="text-[11px] text-accent-soft font-semibold">
                Part Number &amp; Spares Lookup
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleReset}
              title="Reset conversation"
              aria-label="Reset conversation"
              className="hover:bg-white/15 p-1.5 rounded-full transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="hover:bg-white/15 p-1.5 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-background">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={cn(
                "flex gap-2.5 max-w-[90%]",
                msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div
                className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                  msg.role === "user"
                    ? "bg-primary text-white"
                    : "bg-primary/10 text-primary border border-primary/15"
                )}
              >
                {msg.role === "user" ? <UserIcon className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>
              <div
                className={cn(
                  "px-3.5 py-2.5 rounded-2xl text-[13px] shadow-sm",
                  msg.role === "user"
                    ? "bg-primary text-white rounded-tr-sm"
                    : "bg-white border border-border rounded-tl-sm text-foreground"
                )}
              >
                <RichMessageContent content={msg.content} />
              </div>
            </div>
          ))}

          {/* Quick Starter Chips on first open */}
          {messages.length === 1 && !isLoading && (
            <div className="flex flex-wrap gap-1.5 pt-1 pl-9">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendText(q)}
                  className="px-2.5 py-1.5 rounded-full bg-white border border-border hover:border-accent hover:text-accent text-[11px] font-semibold text-primary transition-colors cursor-pointer text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {isLoading && (
            <div className="flex gap-2.5 max-w-[85%] mr-auto">
              <div className="w-7 h-7 rounded-full bg-primary/10 text-primary border border-primary/15 flex items-center justify-center shrink-0">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-white border border-border rounded-tl-sm flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-border">
          <form onSubmit={handleSend} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter part number, model, or question..."
              className="flex-1 rounded-full bg-background border-border focus:border-primary text-sm"
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="rounded-full shrink-0 bg-primary hover:bg-primary-light text-white cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </>
  )
}
