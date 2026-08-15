"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import {
  Sparkles,
  Calendar,
  Clock,
  Video,
  MapPin,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  ShieldCheck,
  Heart,
  MessageCircle,
} from "lucide-react";
import { BridalConsultationForm } from "@/types";
import { BRAND } from "@/lib/constants";
import { getWhatsAppConsultationUrl } from "@/lib/utils";
import { LuxuryDropdown } from "@/components/ui/LuxuryDropdown";

export default function BridalConsultationPage() {
  const [formData, setFormData] = useState<BridalConsultationForm>({
    fullName: "",
    phone: "",
    email: "",
    weddingDate: "",
    cityCountry: "",
    occasion: "Bespoke Bridal Muhurtham",
    preferredFabric: "Pure Silk Organza with Aari Work",
    preferredColor: "Champagne Gold & Soft Pastels",
    budgetRange: "₹40,000 – ₹75,000 (Signature Luxury)",
    consultationType: "Virtual Zoom/WhatsApp",
    customNotes: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger luxury golden confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#DFBA73", "#C5A059", "#FAF8F5", "#F2D2D2"],
    });

    setIsSubmitted(true);

    // Open WhatsApp prefilled message
    const url = getWhatsAppConsultationUrl(formData);
    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
    }, 1200);
  };

  return (
    <div className="pt-36 sm:pt-40 lg:pt-44 pb-24 bg-[var(--bg-page)] text-[var(--text-primary)] min-h-screen transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#1A1816] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>Private Bridal Atelier</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
            Schedule Your Bridal Consultation
          </h1>

          <div className="luxury-divider max-w-xs mx-auto text-[#B88E3E] dark:text-[#DFBA73]">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
          </div>

          <p className="text-xs sm:text-base text-[#544D42] dark:text-[#D4CFCA] leading-relaxed font-sans font-light">
            Reserve an exclusive 1-on-1 design session with <strong className="text-[#8C733E] dark:text-[#DFBA73]">Sangeetha Bharathi & Divya Bharathi</strong>. Available via high-definition Virtual Video Call globally, or in-person at our Boat Club Road studio in Chennai.
          </p>
        </div>

        {/* Form Container */}
        {!isSubmitted ? (
          <div className="bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/35 rounded-3xl p-6 sm:p-10 shadow-xl space-y-8 text-[#1C1A17] dark:text-[#FDFBF7]">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1: Personal Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-semibold border-b border-[#C5A059]/20 pb-2">
                  <span>01. Bride & Contact Details</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-1.5 font-medium">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="e.g. Dr. Meera Chandrasekar"
                      className="w-full bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/30 text-xs sm:text-sm text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#7A7367] dark:placeholder-[#7A746D] px-4 py-3 rounded-xl focus:outline-none focus:border-[#DFBA73]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-1.5 font-medium">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+91 98765 43210 / +1 (555) 000-0000"
                      className="w-full bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/30 text-xs sm:text-sm text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#7A7367] dark:placeholder-[#7A746D] px-4 py-3 rounded-xl focus:outline-none focus:border-[#DFBA73]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-1.5 font-medium">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="meera@example.com"
                      className="w-full bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/30 text-xs sm:text-sm text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#7A7367] dark:placeholder-[#7A746D] px-4 py-3 rounded-xl focus:outline-none focus:border-[#DFBA73]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-1.5 font-medium">
                      Current City & Country *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.cityCountry}
                      onChange={(e) =>
                        setFormData({ ...formData, cityCountry: e.target.value })
                      }
                      placeholder="e.g. London, UK / Chennai, India"
                      className="w-full bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/30 text-xs sm:text-sm text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#7A7367] dark:placeholder-[#7A746D] px-4 py-3 rounded-xl focus:outline-none focus:border-[#DFBA73]"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Wedding & Occasion Details */}
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-semibold border-b border-[#C5A059]/20 pb-2">
                  <span>02. Occasion & Wedding Vision</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-1.5 font-medium">
                      Wedding / Occasion Date
                    </label>
                    <input
                      type="date"
                      value={formData.weddingDate}
                      onChange={(e) =>
                        setFormData({ ...formData, weddingDate: e.target.value })
                      }
                      className="w-full bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/30 text-xs sm:text-sm text-[#1C1A17] dark:text-[#FAF8F5] px-4 py-3 rounded-xl focus:outline-none focus:border-[#DFBA73]"
                    />
                  </div>

                  <div>
                    <LuxuryDropdown
                      label="Occasion Type"
                      options={[
                        { value: "Bespoke Bridal Muhurtham", label: "Bespoke Bridal Muhurtham", sublabel: "Sacred Heirloom Drape" },
                        { value: "Grand Wedding Reception", label: "Grand Wedding Reception", sublabel: "Gilded Statement Couture" },
                        { value: "Sangeet & Cocktail Evening", label: "Sangeet & Cocktail Evening", sublabel: "Fluid & Luminous" },
                        { value: "Engagement & Roka Ceremony", label: "Engagement & Roka Ceremony", sublabel: "Ethereal Pastel Organza" },
                        { value: "Destination Wedding Trousseau", label: "Destination Wedding Trousseau", sublabel: "Multi-Function Wardrobe" },
                        { value: "Sister of the Bride / Groom", label: "Sister of the Bride / Groom", sublabel: "Editorial Red Carpet" },
                      ]}
                      value={formData.occasion}
                      onChange={(val) => setFormData({ ...formData, occasion: val })}
                      size="md"
                    />
                  </div>

                  <div>
                    <LuxuryDropdown
                      label="Preferred Saree Fabric"
                      options={[
                        { value: "Pure Silk Organza with Aari Work", label: "Pure Silk Organza with Aari Work", sublabel: "Translucent 450g Featherweight" },
                        { value: "Metallic Tissue & Regal Zardozi", label: "Metallic Tissue & Regal Zardozi", sublabel: "Liquid Gold Warp & Heavy Relief" },
                        { value: "Viscose Georgette with Crystal Scatter", label: "Viscose Georgette with Crystal Scatter", sublabel: "Fluid Drape & Faceted Sparkle" },
                        { value: "Pure 80g Chiffon with Pitta Jaal", label: "Pure 80g Chiffon with Pitta Jaal", sublabel: "Auspicious Beaten Gold Technique" },
                        { value: "Kanchipuram Silk Blend Heirloom", label: "Kanchipuram Silk Blend Heirloom", sublabel: "Pure Zari Temple Borders" },
                        { value: "Open to Designer Recommendations", label: "Open to Designer Recommendations", sublabel: "Personalized Atelier Curation" },
                      ]}
                      value={formData.preferredFabric}
                      onChange={(val) => setFormData({ ...formData, preferredFabric: val })}
                      size="md"
                    />
                  </div>

                  <div>
                    <LuxuryDropdown
                      label="Preferred Color Palette"
                      options={[
                        { value: "Champagne Gold & Soft Pastels", label: "Champagne Gold & Soft Pastels", sublabel: "Signature Neutral Elegance" },
                        { value: "Blush Rose & Lavender Mist", label: "Blush Rose & Lavender Mist", sublabel: "Feminine Romantic Hues" },
                        { value: "Sage Green & Silver Filigree", label: "Sage Green & Silver Filigree", sublabel: "Soothing Earthy Grandeur" },
                        { value: "Royal Emerald & Imperial Crimson", label: "Royal Emerald & Imperial Crimson", sublabel: "Deep Auspicious Wedding Jewels" },
                        { value: "Celestial Powder Blue", label: "Celestial Powder Blue", sublabel: "Modern Reception Radiance" },
                        { value: "Custom Hand-Dyed Shade Match", label: "Custom Hand-Dyed Shade Match", sublabel: "Match Your Wedding Theme" },
                      ]}
                      value={formData.preferredColor}
                      onChange={(val) => setFormData({ ...formData, preferredColor: val })}
                      size="md"
                    />
                  </div>
                </div>
              </div>

              {/* Step 3: Consultation Mode & Budget */}
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-semibold border-b border-[#C5A059]/20 pb-2">
                  <span>03. Consultation Mode & Budget</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Mode Selector */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-2 font-medium">
                      Consultation Setting
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            consultationType: "Virtual Zoom/WhatsApp",
                          })
                        }
                        className={`p-3 rounded-xl text-left border text-xs flex items-center gap-2 transition-all ${
                          formData.consultationType === "Virtual Zoom/WhatsApp"
                            ? "bg-[#C5A059]/25 border-[#8C733E] dark:border-[#DFBA73] text-[#1C1A17] dark:text-[#FAF8F5]"
                            : "bg-[#FAF7F2] dark:bg-[#121110] border-[#C5A059]/20 text-[#6B6358] dark:text-[#A6A096]"
                        }`}
                      >
                        <Video className="w-4 h-4 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-xs">Virtual Session</p>
                          <p className="text-[10px] text-[#7A7367] dark:text-[#A6A096]">Zoom / WhatsApp</p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            consultationType: "In-Studio Chennai",
                          })
                        }
                        className={`p-3 rounded-xl text-left border text-xs flex items-center gap-2 transition-all ${
                          formData.consultationType === "In-Studio Chennai"
                            ? "bg-[#C5A059]/25 border-[#8C733E] dark:border-[#DFBA73] text-[#1C1A17] dark:text-[#FAF8F5]"
                            : "bg-[#FAF7F2] dark:bg-[#121110] border-[#C5A059]/20 text-[#6B6358] dark:text-[#A6A096]"
                        }`}
                      >
                        <MapPin className="w-4 h-4 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-xs">Chennai Studio</p>
                          <p className="text-[10px] text-[#7A7367] dark:text-[#A6A096]">Boat Club Road</p>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <LuxuryDropdown
                      label="Anticipated Budget Range"
                      options={[
                        { value: "₹25,000 – ₹40,000 (Designer Party Wear)", label: "₹25,000 – ₹40,000", sublabel: "Designer Party Wear & Light Sarees" },
                        { value: "₹40,000 – ₹75,000 (Signature Luxury)", label: "₹40,000 – ₹75,000", sublabel: "Signature Luxury & Heavy Organza" },
                        { value: "₹75,000 – ₹1,50,000 (Heavy Bespoke Bridal)", label: "₹75,000 – ₹1,50,000", sublabel: "Heavy Bespoke Bridal & Zardozi" },
                        { value: "₹1,50,000+ (Full Wedding Trousseau Package)", label: "₹1,50,000+", sublabel: "Complete Trousseau & Multi-Drapes" },
                      ]}
                      value={formData.budgetRange}
                      onChange={(val) => setFormData({ ...formData, budgetRange: val })}
                      size="md"
                    />
                  </div>
                </div>

                {/* Custom Notes */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-1.5 font-medium">
                    Personal Design Vision / Special Requests
                  </label>
                  <textarea
                    rows={3}
                    value={formData.customNotes}
                    onChange={(e) =>
                      setFormData({ ...formData, customNotes: e.target.value })
                    }
                    placeholder="Tell us about your wedding venue, jewelry pairing, monogram initials, or specific sleeve/blouse preferences..."
                    className="w-full bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/30 text-xs sm:text-sm text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#7A7367] dark:placeholder-[#7A746D] p-3.5 rounded-xl focus:outline-none focus:border-[#DFBA73]"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-[#DFBA73] via-[#C5A059] to-[#A8833E] text-[#121110] font-semibold text-xs sm:text-sm uppercase tracking-[0.18em] hover:shadow-2xl hover:shadow-[#C5A059]/40 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Confirm & Schedule Consultation on WhatsApp</span>
                </button>
                <p className="text-[11px] text-[#7A7367] dark:text-[#8A8378] text-center mt-2 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73]" />
                  Your appointment inquiry will open directly with our Founders on WhatsApp.
                </p>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="bg-[#FFFFFF] dark:bg-[#171513] border border-[#DFBA73] rounded-3xl p-8 sm:p-12 text-center space-y-6 animate-in zoom-in-95 duration-500 shadow-xl">
            <div className="w-16 h-16 rounded-full bg-[#C5A059]/20 border-2 border-[#DFBA73] text-[#8C733E] dark:text-[#DFBA73] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h2 className="font-serif text-3xl text-[#1C1A17] dark:text-[#FAF8F5]">
              Appointment Request Sent, {formData.fullName}!
            </h2>

            <p className="text-xs sm:text-sm text-[#544D42] dark:text-[#D4CFCA] max-w-lg mx-auto leading-relaxed">
              Founders Sangeetha Bharathi & Divya Bharathi have received your bridal appointment details. We will confirm your exact time slot via WhatsApp at <strong className="text-[#8C733E] dark:text-[#DFBA73]">{formData.phone}</strong>.
            </p>

            <div className="p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#1B1916] border border-[#C5A059]/25 max-w-md mx-auto text-left text-xs space-y-1.5 text-[#6B6358] dark:text-[#A6A096]">
              <p><strong className="text-[#8C733E] dark:text-[#DFBA73]">Occasion:</strong> {formData.occasion}</p>
              <p><strong className="text-[#8C733E] dark:text-[#DFBA73]">Fabric:</strong> {formData.preferredFabric}</p>
              <p><strong className="text-[#8C733E] dark:text-[#DFBA73]">Setting:</strong> {formData.consultationType}</p>
              <p><strong className="text-[#8C733E] dark:text-[#DFBA73]">Atelier:</strong> Chennai Boat Club Road & Worldwide Video</p>
            </div>

            <div className="pt-2 flex justify-center gap-4">
              <a
                href={getWhatsAppConsultationUrl(formData)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#C5A059] text-[#121110] text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open WhatsApp Chat Again</span>
              </a>
              <button
                onClick={() => setIsSubmitted(false)}
                className="px-6 py-3 rounded-full bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/40 text-[#8C733E] dark:text-[#DFBA73] text-xs font-semibold uppercase tracking-wider"
              >
                Edit Details
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
