"use client"

import React, { Suspense, useEffect, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Upload } from "lucide-react"
import api from "@/lib/api"
import { PageHero } from "@/components/common/page-hero"
import { trackConversion } from "@/lib/analytics"
import { uploadToCloudinary } from "@/lib/utils/cloudinary"

function PartQueryPrefill({ onPrefill }: { onPrefill: (part: string) => void }) {
  const searchParams = useSearchParams()
  useEffect(() => {
    const partFromUrl = searchParams?.get("part")
    if (partFromUrl) onPrefill(partFromUrl)
  }, [searchParams, onPrefill])
  return null
}

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    country: "",
    partNumber: "",
    message: "",
  })

  const handlePrefill = React.useCallback((part: string) => {
    setFormData((prev) => (prev.partNumber ? prev : { ...prev, partNumber: part }))
  }, [])

  const [nameplateFile, setNameplateFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState("")
  const [status, setStatus] = useState("idle")
  const trackedPageViewRef = useRef(false)
  const rfqStartedRef = useRef(false)

  useEffect(() => {
    if (trackedPageViewRef.current) return
    trackedPageViewRef.current = true
    trackConversion("contact_page_view", { page_path: "/contact" })
  }, [])

  const handleFormStart = () => {
    if (rfqStartedRef.current) return
    rfqStartedRef.current = true
    trackConversion("rfq_form_start", {
      form_type: "contact_form",
      part_number: formData.partNumber.trim() || undefined,
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleNameplateFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      setFileError("Nameplate image must be 5 MB or less.")
      return
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setFileError("Allowed formats: JPG, PNG, WEBP.")
      return
    }
    setFileError("")
    setNameplateFile(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    try {
      let attachmentUrl = ""
      if (nameplateFile) {
        attachmentUrl = await uploadToCloudinary(
          nameplateFile,
          "rfq-attachments",
          `contact-nameplate-${Date.now()}`
        )
      }
      const res = await api.post("/contact", {
        ...formData,
        attachmentUrl: attachmentUrl || undefined,
      })
      if (res.status === 200 || res.status === 201) {
        setStatus("success")
        const submittedPart = formData.partNumber.trim() || undefined
        const hasPhoto = Boolean(attachmentUrl)
        trackConversion("rfq_form_submit", {
          method: "contact_form",
          part_number: submittedPart,
          country: formData.country.trim() || undefined,
          has_nameplate_photo: hasPhoto,
        })
        trackConversion("generate_lead", {
          method: "contact_form",
          part_number: submittedPart,
          has_nameplate_photo: hasPhoto,
        })
        rfqStartedRef.current = false
        setNameplateFile(null)
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          country: "",
          partNumber: "",
          message: "",
        })
      } else {
        setStatus("error")
      }
    } catch (error) {
      console.error("Error sending message:", error)
      setStatus("error")
    }
  }

  return (
    <div className="bg-background">
      <Suspense fallback={null}>
        <PartQueryPrefill onPrefill={handlePrefill} />
      </Suspense>

      <PageHero
        title="Contact Corona Marine"
        subtitle="Send your requirement via our inquiry form or email. Include the brand, model, part number, quantity, and delivery port."
        image="/contact-hero.png"
      />

      {/* Main 5/7 Contact Grid (Aarfa-marine signature) */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-light block mb-2">
                  Get In Touch
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary mb-3 leading-tight">
                  We are ready to assist your fleet.
                </h2>
                <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                  Whether you need a stocked marine automation module dispatched to your next port of call or help matching an obsolete part number, our Bhavnagar team is ready to help.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-primary mb-0.5">Head Office</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      PLOT NO. F/14/4, GODOWN NO. A/11 BEST INDUSTRIAL PARK, MADHIYA ROAD, KUMBHARWADA, BHAVNAGAR, GUJARAT - 364006.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-primary mb-0.5">Email Us</h3>
                    <a
                      href="mailto:sales@coronamarineparts.com"
                      onClick={() => trackConversion("email_click", { location: "contact_card" })}
                      className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors"
                    >
                      sales@coronamarineparts.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-primary mb-0.5">Business Hours</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Mon – Fri: 8:00 AM – 6:00 PM IST
                      <br />
                      Sat: 9:00 AM – 4:00 PM IST · Sun: Emergency Only
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Elevated Rounded Form Card */}
            <div className="lg:col-span-7" id="contact-form">
              <div className="bg-white rounded-2xl border border-border marine-shadow p-6 sm:p-8 md:p-10">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent-dark text-[11px] font-extrabold uppercase tracking-wider mb-2.5">
                  20+ Supplier Partnerships · 24-Hour Quote
                </span>
                <h2 className="text-2xl font-extrabold text-primary mb-1.5">
                  Need Urgent Parts? Fill the Form
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Share your part number or requirement — we will quote within 24 hours backed by our 20+ supplier partnerships.
                </p>

                {status === "success" ? (
                  <div className="text-center py-14 px-6 bg-emerald-50 border border-emerald-200 rounded-xl">
                    <CheckCircle className="w-14 h-14 text-emerald-600 mx-auto mb-4" />
                    <h3 className="text-xl font-extrabold text-primary mb-2">Inquiry Received</h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                      Our engineering team will review your requirements and respond within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} onFocus={handleFormStart} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-primary mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="e.g. Capt. James Cook"
                          className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm bg-background/60 focus:bg-white transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-primary mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="james@fleetmanagement.com"
                          className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm bg-background/60 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-primary mb-1.5">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 00000 00000"
                          className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm bg-background/60 focus:bg-white transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-primary mb-1.5">
                          Company / Vessel Name
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Shipping / Fleet Co."
                          className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm bg-background/60 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-primary mb-1.5">
                          Country / Delivery Port
                        </label>
                        <input
                          type="text"
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          placeholder="e.g. Singapore, UAE, Greece, India"
                          className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm bg-background/60 focus:bg-white transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-primary mb-1.5">
                          Part Number / Equipment Model
                        </label>
                        <input
                          type="text"
                          name="partNumber"
                          value={formData.partNumber}
                          onChange={handleChange}
                          placeholder="e.g. Kongsberg RCU502, Woodward 2301D"
                          className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm bg-background/60 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Attach Nameplate Photo (Optional · JPG/PNG/WEBP &le; 5MB)
                      </label>
                      <label className="flex items-center justify-between px-4 py-3 rounded-lg border border-dashed border-border hover:border-accent cursor-pointer bg-background/60 text-xs text-muted-foreground transition-colors">
                        <span className="truncate">
                          {nameplateFile
                            ? nameplateFile.name
                            : "Upload a clear photo of the equipment nameplate or label..."}
                        </span>
                        <Upload className="w-4 h-4 text-primary shrink-0 ml-2" />
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleNameplateFile}
                          className="hidden"
                        />
                      </label>
                      {fileError && (
                        <p className="text-xs text-red-600 font-medium mt-1.5">{fileError}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-1.5">
                        Your Requirements *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        placeholder="List automation systems or spare parts required..."
                        className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm bg-background/60 focus:bg-white resize-none transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full py-3.5 rounded-lg bg-primary hover:bg-primary-light text-white font-bold uppercase tracking-wider text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2.5 disabled:opacity-60 cursor-pointer"
                    >
                      {status === "loading" ? (
                        "Submitting Inquiry..."
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Inquiry</span>
                        </>
                      )}
                    </button>

                    {status === "error" && (
                      <p className="text-red-600 font-semibold text-center text-xs">
                        Submission failed. Please verify connectivity or email sales@coronamarineparts.com.
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Preparation Cards */}
      <section className="py-12 md:py-16 bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "1. Share Your Part Number",
              body: "Send the manufacturer name, model code, exact part number with suffixes or revision, and quantity needed. Attaching a clear nameplate photo helps verify terminal layout.",
            },
            {
              title: "2. Condition & Inspection Confirmation",
              body: "Every quotation confirms New, Unused Surplus, or inspected Used condition grade, real pre-dispatch photographs, and written 30-day return terms upfront.",
            },
            {
              title: "3. Worldwide Air & Sea Dispatch",
              body: "We prepare ESD-safe protective packing and commercial export documentation for urgent 24-hour dispatch of stocked items to Singapore, Dubai, Rotterdam, Piraeus, Houston, and Indian ports.",
            },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-xl bg-background border border-border">
              <h2 className="text-base font-extrabold text-primary mb-2">{item.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Map Embed */}
      <section className="h-[380px] w-full bg-muted">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.5709!2d72.1416!3d21.7645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDQ1JzUyLjIiTiA3MsKwMDgnMjguMCJF!5e0!3m2!1sen!2sin!4v1670000000000"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          title="Corona Marine Parts Location - Bhavnagar, Gujarat"
        />
      </section>
    </div>
  )
}
