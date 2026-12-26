"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, FileText, Check, Loader2, Upload } from "lucide-react"
import api from "@/lib/api"
import { trackConversion } from "@/lib/analytics"
import { uploadToCloudinary } from "@/lib/utils/cloudinary"

interface OrderFormProps {
  productId: string
  productTitle: string
  partNumber?: string
  onClose?: () => void
}

export function OrderForm({ productId, productTitle, partNumber }: OrderFormProps) {
  const initialNotes = partNumber ? `Part Number / Model: ${partNumber}\n` : ""
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [nameplateFile, setNameplateFile] = useState<File | null>(null)

  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    country: "",
    quantity: 1,
    notes: initialNotes,
  })

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      setError("Nameplate image must be under 5 MB.")
      return
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please upload a JPG, PNG, or WEBP nameplate image.")
      return
    }
    setError("")
    setNameplateFile(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      let attachmentUrl = ""
      if (nameplateFile) {
        attachmentUrl = await uploadToCloudinary(
          nameplateFile,
          "rfq-attachments",
          `rfq-nameplate-${Date.now()}`
        )
      }

      await api.post("/orders", {
        customerName: formData.customerName,
        customerPhone: formData.customerPhone,
        customerEmail: formData.customerEmail,
        country: formData.country,
        attachmentUrl: attachmentUrl || undefined,
        items: [
          {
            product: productId,
            productTitle: productTitle,
            quantity: formData.quantity,
          },
        ],
        notes: formData.notes,
      })

      setSuccess(true)
      trackConversion("generate_lead", { method: "quote_form", product: productTitle })
      setTimeout(() => {
        setIsOpen(false)
        setSuccess(false)
        setNameplateFile(null)
        setFormData({
          customerName: "",
          customerPhone: "",
          customerEmail: "",
          country: "",
          quantity: 1,
          notes: initialNotes,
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

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full py-3.5 rounded-lg bg-primary hover:bg-primary-light text-white font-bold uppercase tracking-wider text-xs sm:text-sm shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
      >
        <FileText className="w-4 h-4" />
        Request Quote / Check Availability
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1050] bg-primary-dark/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => !loading && setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="bg-white rounded-2xl border border-border shadow-2xl w-full max-w-md p-6 sm:p-8 relative my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => !loading && setIsOpen(false)}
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
                    Our team will confirm availability, unit condition, and export lead time within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-extrabold text-primary mb-1">
                    Request Spare Part Quote
                  </h2>
                  <p className="text-sm text-muted-foreground mb-1 line-clamp-1">
                    {productTitle}
                  </p>
                  {partNumber && (
                    <p className="text-xs font-mono font-bold text-accent mb-5">
                      Part #: {partNumber}
                    </p>
                  )}

                  {error && (
                    <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-600 text-sm border border-red-200">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.customerName}
                        onChange={(e) =>
                          setFormData({ ...formData, customerName: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 focus:outline-none text-sm"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.customerPhone}
                        onChange={(e) =>
                          setFormData({ ...formData, customerPhone: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 focus:outline-none text-sm"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={formData.customerEmail}
                        onChange={(e) =>
                          setFormData({ ...formData, customerEmail: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 focus:outline-none text-sm"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Quantity
                      </label>
                      <div className="flex items-center rounded-lg border border-border overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              quantity: Math.max(1, formData.quantity - 1),
                            })
                          }
                          className="w-11 h-11 flex items-center justify-center text-primary hover:bg-muted transition-colors text-lg font-bold cursor-pointer"
                        >
                          −
                        </button>
                        <span className="flex-1 text-center text-base font-bold text-primary">
                          {formData.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, quantity: formData.quantity + 1 })
                          }
                          className="w-11 h-11 flex items-center justify-center text-primary hover:bg-muted transition-colors text-lg font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Country / Delivery Port (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.country}
                        onChange={(e) =>
                          setFormData({ ...formData, country: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 focus:outline-none text-sm"
                        placeholder="e.g. Singapore, Dubai, Rotterdam, India"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Nameplate Photo (Optional · JPG/PNG/WEBP &le; 5MB)
                      </label>
                      <label className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg border border-dashed border-border hover:border-accent cursor-pointer bg-muted/30 text-xs text-muted-foreground">
                        <span className="truncate">
                          {nameplateFile
                            ? nameplateFile.name
                            : "Upload nameplate or part label photo..."}
                        </span>
                        <Upload className="w-4 h-4 shrink-0 text-primary" />
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleFileSelect}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Notes (Optional)
                      </label>
                      <textarea
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData({ ...formData, notes: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 focus:outline-none text-sm resize-none"
                        rows={3}
                        placeholder="Part number, vessel name, or shipping instructions..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 rounded-lg bg-accent hover:bg-accent-dark text-white font-bold uppercase tracking-wider text-xs transition-colors disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending Quote Request...
                        </>
                      ) : (
                        "Submit Quote Request"
                      )}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
