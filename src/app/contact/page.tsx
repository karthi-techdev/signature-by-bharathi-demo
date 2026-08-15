"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  MapPin,
  Phone,
  Mail,
  Clock,
  Globe2,
  ShieldCheck,
  Send,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { BRAND } from "@/lib/constants";
import { getWhatsAppGeneralUrl } from "@/lib/utils";
import { LuxuryDropdown } from "@/components/ui/LuxuryDropdown";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Couture Inquiry",
    message: "",
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    const msg = `*Message from Website Contact Form*\n• Name: ${formData.name}\n• Phone: ${formData.phone}\n• Email: ${formData.email}\n• Subject: ${formData.subject}\n• Message: ${formData.message}`;
    const url = getWhatsAppGeneralUrl(msg);
    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
    }, 800);
  };

  return (
    <div className="pt-36 sm:pt-40 lg:pt-44 pb-24 bg-[var(--bg-page)] text-[var(--text-primary)] min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#1A1816] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
            <MapPin className="w-3.5 h-3.5" />
            <span>Chennai Atelier & Global Concierge</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
            Connect With Our Atelier
          </h1>

          <div className="luxury-divider max-w-xs mx-auto text-[#B88E3E] dark:text-[#DFBA73]">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
          </div>

          <p className="text-xs sm:text-base text-[#544D42] dark:text-[#D4CFCA] leading-relaxed font-sans font-light">
            Whether booking an in-person fitting in Chennai, commissioning custom bridal dyeing, or inquiring about international DHL express delivery, our concierge is at your service.
          </p>
        </div>

        {/* Contact Info Cards + Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Contact Info & Atelier Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Atelier Card */}
            <div className="p-8 rounded-3xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/30 shadow-md space-y-5">
              <div>
                <span className="text-[10.5px] uppercase tracking-[0.2em] text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                  Private Salon Location
                </span>
                <h3 className="font-serif text-2xl text-[#1C1A17] dark:text-[#FAF8F5] mt-1">
                  The Chennai Atelier
                </h3>
              </div>

              <div className="space-y-3.5 text-xs text-[#544D42] dark:text-[#D4CFCA]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#1C1A17] dark:text-[#FAF8F5]">
                      {BRAND.location.street}
                    </p>
                    <p>{BRAND.location.city}, {BRAND.location.state} - {BRAND.location.pincode}, India</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0" />
                  <div>
                    <a href={`tel:${BRAND.phoneDisplay}`} className="hover:text-[#8C733E] dark:hover:text-[#DFBA73] transition-colors font-medium">
                      {BRAND.phoneDisplay}
                    </a>
                    <span className="text-[10px] text-[#7A7367] dark:text-[#8A8378] ml-2">(WhatsApp & Calls)</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0" />
                  <a href={`mailto:${BRAND.email}`} className="hover:text-[#8C733E] dark:hover:text-[#DFBA73] transition-colors font-medium">
                    {BRAND.email}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#1C1A17] dark:text-[#FAF8F5]">Atelier Hours (IST)</p>
                    <p>{BRAND.openingHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <a
                  href={getWhatsAppGeneralUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] font-semibold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>

            {/* Worldwide Shipping Guarantee */}
            <div id="shipping" className="p-8 rounded-3xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/25 shadow-md space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                <Globe2 className="w-4 h-4" />
                <span>Worldwide Delivery Timelines</span>
              </div>
              <ul className="space-y-2 text-xs text-[#6B6358] dark:text-[#A6A096]">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0" />
                  <span><strong>India Express:</strong> 3-5 business days via BlueDart.</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0" />
                  <span><strong>USA, UK, Canada:</strong> 7-10 business days via DHL.</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0" />
                  <span><strong>Singapore, UAE, Australia:</strong> 6-9 business days.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Interactive Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/35 shadow-xl">
              <div className="space-y-2 mb-8">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A17] dark:text-[#FAF8F5]">
                  Send a Direct Message
                </h3>
                <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096]">
                  Our designer team reviews all inquiries and replies promptly within 2-4 hours.
                </p>
              </div>

              {!isSent ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-1.5 font-medium">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Sangeetha Raman"
                        className="w-full bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/30 text-xs sm:text-sm text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#7A7367] dark:placeholder-[#7A746D] px-4 py-3 rounded-xl focus:outline-none focus:border-[#DFBA73]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-1.5 font-medium">
                        WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/30 text-xs sm:text-sm text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#7A7367] dark:placeholder-[#7A746D] px-4 py-3 rounded-xl focus:outline-none focus:border-[#DFBA73]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-1.5 font-medium">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sangeetha@example.com"
                      className="w-full bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/30 text-xs sm:text-sm text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#7A7367] dark:placeholder-[#7A746D] px-4 py-3 rounded-xl focus:outline-none focus:border-[#DFBA73]"
                    />
                  </div>

                  <div>
                    <LuxuryDropdown
                      label="Subject"
                      options={[
                        { value: "General Saree Inquiry", label: "General Saree Inquiry", sublabel: "Product details, weave & styling" },
                        { value: "Custom Bridal Blouse & Draping", label: "Custom Bridal Blouse & Draping", sublabel: "Neckline, embroidery & measurements" },
                        { value: "Bespoke Color Dyeing Request", label: "Bespoke Color Dyeing Request", sublabel: "Custom shade matching & ombre" },
                        { value: "International Shipping & Customs", label: "International Shipping & Customs", sublabel: "DHL Express rates & timelines" },
                        { value: "Celebrity & Media Styling", label: "Celebrity & Media Styling", sublabel: "Press, shoots & award galas" },
                      ]}
                      value={formData.subject}
                      onChange={(val) => setFormData({ ...formData, subject: val })}
                      size="md"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-1.5 font-medium">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please let us know your requirements or the specific creation you are inquiring about..."
                      className="w-full bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/30 text-xs sm:text-sm text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#7A7367] dark:placeholder-[#7A746D] p-3.5 rounded-xl focus:outline-none focus:border-[#DFBA73]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#DFBA73] via-[#C5A059] to-[#A8833E] text-[#121110] font-semibold text-xs uppercase tracking-widest hover:shadow-xl hover:shadow-[#C5A059]/30 transition-all flex items-center justify-center gap-2 shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message on WhatsApp</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-10 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto" />
                  <h4 className="font-serif text-2xl text-[#1C1A17] dark:text-[#FAF8F5]">
                    Thank You, {formData.name}!
                  </h4>
                  <p className="text-xs text-[#6B6358] dark:text-[#A6A096] max-w-md mx-auto">
                    Your message has been received. Our concierge team in Chennai will respond promptly on WhatsApp at {formData.phone}.
                  </p>
                  <button
                    onClick={() => setIsSent(false)}
                    className="px-6 py-2 rounded-full border border-[#C5A059]/40 text-xs text-[#8C733E] dark:text-[#DFBA73]"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
