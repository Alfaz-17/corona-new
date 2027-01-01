"use client"

import { useState, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import { X, FileText, Check, Loader2 } from "lucide-react"
import api from "@/lib/api"
import { trackConversion } from "@/lib/analytics"

interface OrderFormProps {
  productId?: string
  productTitle?: string
  partNumber?: string
  onClose?: () => void
  triggerLabel?: string
  triggerClassName?: string
  hideTrigger?: boolean
  controlledOpen?: boolean
  onControlledOpenChange?: (open: boolean) => void
  modalBadge?: string
  modalTitle?: string
  modalSubtitle?: string
  submitLabel?: string
}

export function OrderForm({
  productId,
  productTitle = "",
  partNumber,
  triggerLabel = "Request Quote / Check Availability",
  triggerClassName,
  hideTrigger = false,
  controlledOpen,
  onControlledOpenChange,
  modalBadge,
  modalTitle = "Request Quick Quote",
  modalSubtitle = "Share your details and we will confirm stock and price shortly.",
  submitLabel = "Submit Quote Request",
}: OrderFormProps) {
  const autoProductInfo =
    partNumber && productTitle && partNumber !== productTitle
      ? `${productTitle} (${partNumber})`
      : productTitle || partNumber || ""

  const [internalOpen, setInternalOpen] = useState(false)
  const isControlled = typeof controlledOpen === "boolean"
  const isOpen = isControlled ? controlledOpen : internalOpen

  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next)
    onControlledOpenChange?.(next)
  }

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [mounted, setMounted] = useState(false)
  const rfqStartedRef = useRef(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!isOpen) {
      rfqStartedRef.current = false
    }
  }, [isOpen])

  const handleFormStart = () => {
    if (rfqStartedRef.current) return
    rfqStartedRef.current = true
    trackConversion("rfq_form_start", {
      form_type: productId ? "quote_form" : "timed_quote_popup",
      product: autoProductInfo || undefined,
    })
  }

  const [formData, setFormData] = useState({
    nameOrCompany: "",
    contact: "",
    productInfo: autoProductInfo,
    quantity: 1,
  })

  useEffect(() => {
    if (!isOpen) {
      setFormData((prev) =>
        prev.productInfo === autoProductInfo ? prev : { ...prev, productInfo: autoProductInfo }
      )
    } else if (autoProductInfo && !formData.productInfo) {
      setFormData((prev) => ({ ...prev, productInfo: autoProductInfo }))
    }
  }, [isOpen, autoProductInfo])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const contactVal = formData.contact.trim()
    const isEmail = contactVal.includes("@")
    const safeQty = Math.max(1, Number(formData.quantity) || 1)
    const resolvedProductInfo = formData.productInfo.trim() || autoProductInfo || "General Spare Part Inquiry"

    try {
      if (productId) {
        await api.post("/orders", {
          customerName: formData.nameOrCompany.trim(),
          customerPhone: contactVal,
          customerEmail: isEmail ? contactVal : undefined,
          items: [
            {
              product: productId,
              productTitle: productTitle || resolvedProductInfo,
              quantity: safeQty,
            },
          ],
          notes: `Product: ${resolvedProductInfo}\nQuantity: ${safeQty}`,
        })
      } else {
        await api.post("/contact", {
          name: formData.nameOrCompany.trim(),
          email: isEmail ? contactVal : "",
          phone: !isEmail ? contactVal : "",
          partNumber: resolvedProductInfo,
          message: `Product: ${resolvedProductInfo}\nQuantity: ${safeQty}`,
        })
      }

      setSuccess(true)
      const method = productId ? "quote_form" : "timed_quote_popup"
      trackConversion("rfq_form_submit", {
        method,
        product: resolvedProductInfo,
        quantity: safeQty,
      })
      trackConversion("generate_lead", {
        method,
        product: resolvedProductInfo,
        quantity: safeQty,
      })
      rfqStartedRef.current = false
      setTimeout(() => {
        setOpen(false)
        setSuccess(false)
        setFormData({
          nameOrCompany: "",
          contact: "",
          productInfo: autoProductInfo,
          quantity: 1,
        })
      }, 2000)
    } catch (err: any) {
      setError(
        err.response?.data?.error ||
          err.message ||
          "Failed to send quote request. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          data-quote-modal-open="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1050] bg-primary-dark/65 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 overflow-y-auto"
          onClick={() => !loading && setOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            className="bg-white rounded-2xl border border-border shadow-2xl w-full max-w-md p-6 sm:p-8 relative my-auto"
            onClick={(e) => e.stopPropagation()}
          >
              <button
                type="button"
                onClick={() => !loading && setOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full flex items-center justify-center absolute top-4 right-4 text-muted-foreground hover:text-primary hover:bg-muted transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {success ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-extrabold text-primary mb-2">
                    Quote Request Received!
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Our team will reply with availability, condition, and pricing within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  {modalBadge && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent-dark text-[11px] font-extrabold uppercase tracking-wider mb-2.5">
                      {modalBadge}
                    </span>
                  )}
                  <h2 className="text-xl font-extrabold text-primary mb-1 pr-6">
                    {modalTitle}
                  </h2>
                  <p className="text-xs sm:text-[13px] text-muted-foreground mb-5 leading-relaxed">
                    {modalSubtitle}
                  </p>

                  {error && (
                    <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-600 text-sm border border-red-200">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} onFocus={handleFormStart} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Name / Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.nameOrCompany}
                        onChange={(e) =>
                          setFormData({ ...formData, nameOrCompany: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 focus:outline-none text-sm"
                        placeholder="Your name or company name"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Email / Contact (Phone or WhatsApp) *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.contact}
                        onChange={(e) =>
                          setFormData({ ...formData, contact: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 focus:outline-none text-sm"
                        placeholder="email@company.com or +91 XXXXX XXXXX"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Product Info
                      </label>
                      <textarea
                        rows={2}
                        value={formData.productInfo}
                        onChange={(e) =>
                          setFormData({ ...formData, productInfo: e.target.value })
                        }
                        placeholder="Part number, brand, model, or marine equipment name"
                        className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10 focus:outline-none text-sm text-primary font-medium resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Quantity <span className="font-normal text-muted-foreground">(Optional)</span>
                      </label>
                      <div className="flex items-center rounded-lg border border-border overflow-hidden w-40">
                        <button
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              quantity: Math.max(1, (Number(formData.quantity) || 1) - 1),
                            })
                          }
                          aria-label="Decrease quantity"
                          className="w-10 h-10 flex items-center justify-center text-primary hover:bg-muted transition-colors text-lg font-bold cursor-pointer"
                        >
                          −
                        </button>
                        <input
                          type="number"
                          min={1}
                          value={formData.quantity}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              quantity: Math.max(1, Number(e.target.value) || 1),
                            })
                          }
                          aria-label="Quantity"
                          className="w-full text-center text-sm font-bold text-primary focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              quantity: (Number(formData.quantity) || 1) + 1,
                            })
                          }
                          aria-label="Increase quantity"
                          className="w-10 h-10 flex items-center justify-center text-primary hover:bg-muted transition-colors text-lg font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 rounded-lg bg-accent hover:bg-accent-dark text-white font-bold uppercase tracking-wider text-xs transition-colors disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer mt-2"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending Quote Request...
                        </>
                      ) : (
                        submitLabel
                      )}
                    </button>
                  </form>
                </>
              )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <>
      {!hideTrigger && (
        <button
          type="button"
          onClick={() => {
            trackConversion("product_enquiry_click", {
              product_id: productId || undefined,
              item_name: productTitle || autoProductInfo || undefined,
              part_number: partNumber || undefined,
              label: triggerLabel,
            })
            setOpen(true)
          }}
          className={
            triggerClassName ||
            "w-full py-3.5 rounded-lg bg-primary hover:bg-primary-light text-white font-bold uppercase tracking-wider text-xs sm:text-sm shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          }
        >
          <FileText className="w-4 h-4 shrink-0" />
          <span className="truncate">{triggerLabel}</span>
        </button>
      )}

      {mounted ? createPortal(modalContent, document.body) : null}
    </>
  )
}
