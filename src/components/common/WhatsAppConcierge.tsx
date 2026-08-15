"use client";

import React, { useState } from "react";
import { MessageCircle, X, Sparkles, Send, Clock, ShieldCheck, Heart } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { getWhatsAppGeneralUrl } from "@/lib/utils";

export function WhatsAppConcierge() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState("");

  const quickOptions = [
    {
      title: "👰 Bespoke Bridal Consultation",
      msg: "Hello! I am planning my wedding and would love to book a personalized bridal styling consultation with Founders Sangeetha & Divya Bharathi.",
    },
    {
      title: "✨ Organza & Tissue Saree Inquiry",
      msg: "Hello Signature by Bharathi! I am exploring your handcrafted Organza and Tissue Saree collections. Could you share current availability?",
    },
    {
      title: "✂️ Custom Color & Blouse Tailoring",
      msg: "Hi! I would like to inquire about getting a custom saree dyed and tailored with made-to-measure Aari embroidery.",
    },
    {
      title: "✈️ International Shipping Timelines",
      msg: "Hello! I am ordering from outside India and would like to know your DHL express delivery timeline and customs process.",
    },
  ];

  const handleQuickSend = (msg: string) => {
    const url = getWhatsAppGeneralUrl(msg);
    window.open(url, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMsg.trim()) return;
    const url = getWhatsAppGeneralUrl(customMsg);
    window.open(url, "_blank", "noopener,noreferrer");
    setCustomMsg("");
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Concierge Modal Popup */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[350px] sm:w-[390px] rounded-2xl shadow-2xl overflow-hidden border border-[#C5A059]/40 bg-[#FFFFFF] dark:bg-[#171513] text-[#1C1A17] dark:text-[#FDFBF7] animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="p-5 bg-gradient-to-r from-[#F4EFEB] via-[#EFE9DF] to-[#EAE2D5] dark:from-[#221F1C] dark:via-[#2D2823] dark:to-[#1F1B17] border-b border-[#C5A059]/30 relative text-[#1C1A17] dark:text-[#FDFBF7]">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-[#8C733E] dark:text-[#DFBA73] hover:bg-[#C5A059]/20 transition-colors"
              aria-label="Close Concierge"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-3.5">
              <div className="relative">
                <div className="w-12 h-12 rounded-full border-2 border-[#8C733E] dark:border-[#DFBA73] overflow-hidden bg-[#FAF7F2] dark:bg-[#2C2722] flex items-center justify-center text-[#8C733E] dark:text-[#DFBA73] font-serif font-bold text-lg shadow-inner">
                  SB
                </div>
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#FFFFFF] dark:border-[#171513]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-serif font-medium text-base tracking-wide text-[#1C1A17] dark:text-[#FDFBF7]">
                    Signature Concierge
                  </h3>
                  <Sparkles className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73]" />
                </div>
                <p className="text-xs text-[#8C733E] dark:text-[#DFBA73] flex items-center gap-1 mt-0.5 font-medium">
                  <Clock className="w-3 h-3" />
                  Usually replies within 15 mins
                </p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-4 space-y-4 max-h-[380px] overflow-y-auto bg-[#FAF7F2]/90 dark:bg-[#141312]/90">
            {/* Atelier Message Bubble */}
            <div className="bg-[#FFFFFF] dark:bg-[#24201C] p-3.5 rounded-2xl rounded-tl-none border border-[#C5A059]/20 text-xs text-[#4E483E] dark:text-[#E8E2D9] leading-relaxed shadow-sm">
              <p className="font-semibold text-[#8C733E] dark:text-[#DFBA73] mb-1">
                Vanakkam & Welcome to Signature by Bharathi 🌸
              </p>
              <p>
                How may our design team in Chennai assist your couture journey today? Tap an option below to chat directly with our stylists on WhatsApp.
              </p>
            </div>

            {/* Quick Option Buttons */}
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-widest text-[#7A7367] dark:text-[#A69E92] font-semibold">
                Quick Inquiries
              </p>
              {quickOptions.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleQuickSend(opt.msg)}
                  className="w-full text-left p-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#1F1C18] hover:bg-[#FAF7F2] dark:hover:bg-[#2A251F] border border-[#C5A059]/25 hover:border-[#DFBA73] transition-all text-xs text-[#1C1A17] dark:text-[#FAF8F5] flex items-center justify-between group shadow-xs"
                >
                  <span className="group-hover:text-[#8C733E] dark:group-hover:text-[#DFBA73] transition-colors pr-2">
                    {opt.title}
                  </span>
                  <MessageCircle className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73] opacity-60 group-hover:opacity-100 flex-shrink-0" />
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <form onSubmit={handleCustomSubmit} className="pt-2">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={customMsg}
                  onChange={(e) => setCustomMsg(e.target.value)}
                  placeholder="Type your bespoke inquiry..."
                  className="w-full bg-[#FFFFFF] dark:bg-[#1B1916] text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#7A7367] dark:placeholder-[#8A8378] text-xs px-3.5 py-2.5 pr-10 rounded-xl border border-[#C5A059]/30 focus:outline-none focus:border-[#DFBA73] transition-colors shadow-xs"
                />
                <button
                  type="submit"
                  disabled={!customMsg.trim()}
                  className="absolute right-1.5 p-1.5 rounded-lg bg-[#C5A059] hover:bg-[#DFBA73] text-[#121110] disabled:opacity-30 disabled:hover:bg-[#C5A059] transition-all"
                  aria-label="Send WhatsApp message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Footer badge */}
          <div className="px-4 py-2.5 bg-[#FAF7F2] dark:bg-[#1B1916] border-t border-[#C5A059]/20 flex items-center justify-between text-[11px] text-[#7A7367] dark:text-[#A6A096]">
            <span className="flex items-center gap-1 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73]" />
              Official WhatsApp Verified
            </span>
            <span className="flex items-center gap-1 text-[#8C733E] dark:text-[#DFBA73] font-medium">
              <Heart className="w-3 h-3 fill-current" />
              Chennai Atelier
            </span>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-gradient-to-r from-[#DFBA73] via-[#C5A059] to-[#A8833E] text-[#121110] font-medium text-sm shadow-xl shadow-[#C5A059]/30 hover:scale-105 active:scale-95 transition-all duration-300 border border-[#FFF3D6]/50"
        aria-label="Open Luxury WhatsApp Concierge"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#121110]"></span>
        </span>
        <MessageCircle className="w-5 h-5" />
        <span className="tracking-wide font-serif text-sm">
          WhatsApp Concierge
        </span>
      </button>
    </div>
  );
}
