"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, Star, Quote, ChevronLeft, ChevronRight, CheckCircle2, MapPin } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-[#F4EFEB] dark:bg-[#171513] text-[#1D1A16] dark:text-[#FDFBF7] relative border-t border-[#C5A059]/25 overflow-hidden transition-colors duration-300">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#DFBA73]/10 dark:bg-[#DFBA73]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAE2D5] dark:bg-[#201D19] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>Cherished Memories</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
            Real Brides & Worldwide Stories
          </h2>

          <div className="luxury-divider max-w-xs mx-auto text-[#B88E3E] dark:text-[#DFBA73]">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
          </div>

          <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096] leading-relaxed font-sans">
            Hear from our brides across London, San Francisco, Singapore, Chennai, Dubai, and Toronto who entrusted us with their most momentous day.
          </p>
        </div>

        {/* Testimonials Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="p-7 sm:p-8 rounded-3xl bg-[#FFFFFF] dark:bg-[#121110] border border-[#C5A059]/25 hover:border-[#DFBA73] transition-all duration-500 shadow-md hover:shadow-xl flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Header with Star Rating */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#C5A059]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10.5px] text-[#8C8478] dark:text-[#8A8378] font-sans">
                    {item.date}
                  </span>
                </div>

                {/* Review Quote */}
                <div className="relative">
                  <Quote className="w-4 h-4 text-[#B88E3E] dark:text-[#DFBA73] mb-2 opacity-60" />
                  <p className="text-xs sm:text-[13px] text-[#544D42] dark:text-[#D4CFCA] leading-relaxed font-serif italic">
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>

                {/* Outfit detail */}
                <div className="p-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#1B1916] border border-[#C5A059]/20 text-[11px] text-[#8C733E] dark:text-[#DFBA73]">
                  <span className="font-semibold text-[#1C1A17] dark:text-[#E8E2D9]">Outfit Worn: </span>
                  <span>{item.outfitWorn}</span>
                </div>
              </div>

              {/* Client Info */}
              <div className="pt-6 mt-6 border-t border-[#C5A059]/20 flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#DFBA73]/50 flex-shrink-0 bg-[#EFE9DF] dark:bg-[#25221E]">
                  <Image
                    src={item.image}
                    alt={item.clientName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-serif text-sm text-[#1C1A17] dark:text-[#FAF8F5] truncate">
                      {item.clientName}
                    </h4>
                    {item.verifiedBride && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-[11px] text-[#6B6358] dark:text-[#A6A096] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
                    {item.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
