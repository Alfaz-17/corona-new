"use client"

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion"
import Image from "next/image"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Upload } from "lucide-react";
import api from "@/lib/api";
import { trackConversion } from "@/lib/analytics";
import { uploadToCloudinary } from "@/lib/utils/cloudinary";

function PartQueryPrefill({ onPrefill }: { onPrefill: (part: string) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const partFromUrl = searchParams?.get("part");
    if (partFromUrl) onPrefill(partFromUrl);
  }, [searchParams, onPrefill]);
  return null;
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
  });

  const handlePrefill = React.useCallback((part: string) => {
    setFormData((prev) => (prev.partNumber ? prev : { ...prev, partNumber: part }));
  }, []);

  const [nameplateFile, setNameplateFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState("idle"); 

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNameplateFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setFileError("Nameplate image must be 5 MB or less.");
      return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setFileError("Allowed formats: JPG, PNG, WEBP.");
      return;
    }
    setFileError("");
    setNameplateFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      let attachmentUrl = "";
      if (nameplateFile) {
        attachmentUrl = await uploadToCloudinary(nameplateFile, "rfq-attachments", `contact-nameplate-${Date.now()}`);
      }

      const res = await api.post("/contact", {
        ...formData,
        attachmentUrl: attachmentUrl || undefined,
      });
      if (res.status === 200 || res.status === 201) {
        setStatus("success");
        trackConversion("generate_lead", { method: "contact_form" });
        setNameplateFile(null);
        setFormData({ name: "", email: "", phone: "", company: "", country: "", partNumber: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("error");
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 93765 02550"],
      action: "tel:+919376502550",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["sales@coronamarineparts.com"],
      action: "mailto:sales@coronamarineparts.com",
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["PLOT NO. F/14/4, GODOWN NO. A/11 BEST INDUSTRIAL PARK, MADHIYA ROAD, KUMBHARWADA, BHAVNAGAR, GUJARAT- 364006."],
      action: null,
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: [
        "Mon - Fri: 8:00 AM - 6:00 PM",
        "Sat: 9:00 AM - 4:00 PM",
        "Sun: Emergency Only",
      ],
      action: null,
    },
  ];

  return (
    <div className="bg-white">
      <Suspense fallback={null}>
        <PartQueryPrefill onPrefill={handlePrefill} />
      </Suspense>
      {/* Hero Section */}
      <section className="relative min-h-[60dvh] pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 flex items-center justify-center bg-primary overflow-hidden">
        <div className="absolute inset-0">
           <Image 
            src="/contact-hero.png" 
            alt="Contact" 
            fill
            priority
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-sans font-extrabold uppercase tracking-tighter mb-3 sm:mb-4">
              Contact Us
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-accent font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-6 sm:mb-8 max-w-2xl mx-auto">
              Marine Spare Parts & Technical Support
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <a
                href="tel:+919376502550"
                onClick={() => trackConversion("phone_click", { location: "contact_hero" })}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-accent text-white font-bold uppercase tracking-widest text-[10px] sm:text-xs hover:bg-white hover:text-primary transition-all"
              >
                Call Now
              </a>
              <a
                href="#contact-form"
                className="px-6 sm:px-8 py-3 sm:py-4 border border-white/30 text-white font-bold uppercase tracking-widest text-[10px] sm:text-xs hover:bg-white hover:text-primary transition-all"
              >
                Get Quote
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 md:gap-16">
          
          {/* Contact Details */}
          <div className="lg:col-span-1 space-y-8">
            <h2 className="text-3xl font-bold text-primary mb-8 border-b-2 border-accent pb-4 inline-block">Contact Info</h2>
            <div className="grid grid-cols-1 gap-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex gap-6 p-6 bg-muted/20 border border-border group hover:border-accent transition-colors">
                  <div className="w-12 h-12 bg-primary text-white flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                    <info.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary uppercase text-sm mb-2">{info.title}</h3>
                    <div className="space-y-1">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-muted-foreground">
                          {info.action && idx === 0 ? (
                            <a
                              href={info.action}
                              onClick={() => {
                                if (info.action?.startsWith("tel:")) {
                                  trackConversion("phone_click", { location: "contact_card" });
                                } else if (info.action?.startsWith("mailto:")) {
                                  trackConversion("email_click", { location: "contact_card" });
                                }
                              }}
                              className="hover:text-accent font-medium"
                            >
                              {detail}
                            </a>
                          ) : detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Working Hours & Priority Inquiry Desk */}
            <div className="mt-12 p-8 bg-primary/5 border-l-4 border-accent shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-3 uppercase tracking-wider">
                  Working Hours &amp; Urgent Requisitions
                </h3>
                <p className="text-muted-foreground text-sm mb-2">
                  Mon–Fri: 08:00–18:00 IST · Sat: 09:00–16:00 IST · Sun: Emergency only
                </p>
                <p className="text-muted-foreground text-sm mb-6">
                  For vessel-down or dry-dock part requests, include your maker, model, and part number for priority dispatch options.
                </p>
                <a href="tel:+919376502550" className="inline-flex items-center text-primary font-bold hover:text-accent transition-all">
                   <Phone className="w-4 h-4 mr-2" /> CALL +91 93765 02550
                </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 border border-border shadow-2xl relative">
              <h2 className="text-3xl font-bold text-primary mb-10">Send a Query</h2>
              
              {status === "success" ? (
                <div className="text-center py-20 bg-accent/10 rounded-xl">
                  <CheckCircle className="w-20 h-20 text-accent mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-primary mb-2">Inquiry Received</h3>
                  <p className="text-muted-foreground">Our engineering team will review your requirements and respond within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary uppercase">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-border focus:border-accent outline-none bg-muted/10"
                        required
                        placeholder="e.g. Capt. James Cook"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary uppercase">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-border focus:border-accent outline-none bg-muted/10"
                        required
                        placeholder="james@fleetmanagement.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary uppercase">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-border focus:border-accent outline-none bg-muted/10"
                        placeholder="+91 00000 00000"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary uppercase">Company Name</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-border focus:border-accent outline-none bg-muted/10"
                        placeholder="Logistics Corp"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary uppercase">Country / Delivery Port</label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-border focus:border-accent outline-none bg-muted/10"
                        placeholder="e.g. Singapore, UAE, Greece, India"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary uppercase">Part Number / Equipment Model</label>
                      <input
                        type="text"
                        name="partNumber"
                        value={formData.partNumber}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-border focus:border-accent outline-none bg-muted/10"
                        placeholder="e.g. Kongsberg RCU502, Woodward 2301D"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary uppercase">Attach Nameplate Photo (Optional · JPG/PNG/WEBP &le; 5MB)</label>
                    <label className="flex items-center justify-between px-4 py-3 border border-dashed border-border hover:border-accent cursor-pointer bg-muted/10 text-xs text-muted-foreground">
                      <span className="truncate">
                        {nameplateFile ? nameplateFile.name : "Upload a clear photo of the equipment nameplate or label..."}
                      </span>
                      <Upload className="w-4 h-4 text-primary shrink-0 ml-2" />
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleNameplateFile}
                        className="hidden"
                      />
                    </label>
                    {fileError && <p className="text-xs text-red-600 font-medium">{fileError}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary uppercase">Your Requirements</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border focus:border-accent outline-none bg-muted/10 h-40 resize-none"
                      required
                      placeholder="List automation systems or spare parts required..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-primary text-white font-bold uppercase tracking-widest hover:bg-accent transition-all flex items-center justify-center gap-4"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? "TRANSMITTING..." : (
                      <>
                        <Send className="w-5 h-5" />
                        SEND TRANSMISSION
                      </>
                    )}
                  </button>

                  {status === "error" && (
                    <p className="text-red-500 font-bold text-center mt-4 uppercase text-xs tracking-widest">
                      Transmission Failed. Please verify connectivity and try again.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quote Preparation & Export Information */}
      <section className="py-12 sm:py-16 bg-muted/20 border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 border border-border space-y-3">
            <h2 className="text-base font-bold text-primary uppercase tracking-wider">
              1. Share Your Part Number
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Send the manufacturer name, model code, exact part number with suffixes or revision, and quantity needed. Attaching a clear photograph of your existing unit nameplate helps our Bhavnagar technical team verify terminal layout and hardware revisions before quoting.
            </p>
          </div>
          <div className="bg-white p-6 border border-border space-y-3">
            <h2 className="text-base font-bold text-primary uppercase tracking-wider">
              2. Condition &amp; Inspection Confirmation
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Corona Marine Parts supplies New, Unused Surplus, Reconditioned, and inspected Used marine automation and ship machinery spares sourced near Alang Shipyard. Every quotation confirms unit condition, pre-dispatch photographs, and written warranty terms upfront.
            </p>
          </div>
          <div className="bg-white p-6 border border-border space-y-3">
            <h2 className="text-base font-bold text-primary uppercase tracking-wider">
              3. Worldwide Air &amp; Sea Dispatch
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We prepare ESD-safe protective packing and commercial export documentation for urgent air courier or freight deliveries to Singapore, Dubai, Rotterdam, Piraeus, Houston, and major Indian ports including Mumbai, Kochi, Chennai, and Visakhapatnam.
            </p>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full hover:brightness-110 transition-all duration-700">
         <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.5709!2d72.1416!3d21.7645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDQ1JzUyLjIiTiA3MsKwMDgnMjguMCJF!5e0!3m2!1sen!2sin!4v1670000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 uppercase tracking-tight">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-10 text-white/70 max-w-2xl mx-auto">
              Contact our marine experts today for a free consultation
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a 
                href="tel:+919376502550" 
                className="px-10 py-5 bg-accent text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-primary transition-all flex items-center justify-center gap-3"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a 
                href="#contact-form" 
                className="px-10 py-5 border border-white/30 text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-primary transition-all flex items-center justify-center gap-3"
              >
                <Send className="w-5 h-5" />
                Get Quote
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
