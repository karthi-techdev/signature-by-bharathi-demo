"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Quote, ArrowRight, Star } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { CELEBRITY_LOOKS } from "@/data/celebrities";
import { BRAND } from "@/lib/constants";

export function CelebrityStylingSection() {
  return (
    <section className="py-24 bg-[#F4EFEB] dark:bg-[#171513] text-[#1D1A16] dark:text-[#FDFBF7] relative border-t border-[#C5A059]/25 overflow-hidden transition-colors duration-300">
      {/* Background radial gold glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#DFBA73]/10 dark:bg-[#DFBA73]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAE2D5] dark:bg-[#201D19] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>Red Carpet & Editorial PR</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
            Styled by Signature
          </h2>

          <div className="luxury-divider max-w-xs mx-auto text-[#B88E3E] dark:text-[#DFBA73]">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
          </div>

          <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096] leading-relaxed font-sans">
            Worn and adored by South Indian cinema icons, leading models, and celebrity stylists for award nights, film promotions, and high-fashion editorial campaigns.
          </p>
        </div>

        {/* Celebrity Looks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {CELEBRITY_LOOKS.slice(0, 3).map((celeb) => (
            <div
              key={celeb.id}
              className="group bg-[#FFFFFF] dark:bg-[#121110] rounded-3xl overflow-hidden border border-[#C5A059]/30 hover:border-[#DFBA73] transition-all duration-500 shadow-md hover:shadow-2xl flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4EFEB] dark:bg-[#1F1C18]">
                <Image
                  src={celeb.image}
                  alt={`${celeb.celebrityName} in ${celeb.outfitName}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121110] via-transparent to-transparent" />

                {/* Event Tag */}
                <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#121110]/85 backdrop-blur-md border border-[#C5A059]/40 text-[#DFBA73] text-[10px] uppercase tracking-wider font-semibold">
                  {celeb.tag}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#8C733E] dark:text-[#DFBA73]">
                    <span className="font-serif text-lg text-[#1C1A17] dark:text-[#FAF8F5]">
                      {celeb.celebrityName}
                    </span>
                    <span className="text-[11px] text-[#6B6358] dark:text-[#A6A096] font-sans">
                      {celeb.role.split("&")[0]}
                    </span>
                  </div>

                  <p className="text-xs text-[#8C733E] dark:text-[#DFBA73] font-serif font-medium">
                    {celeb.outfitName}
                  </p>

                  <p className="text-[11px] text-[#8C8478] dark:text-[#8A8378]">
                    Occasion: {celeb.event}
                  </p>

                  {celeb.quote && (
                    <div className="relative mt-3 p-3 rounded-xl bg-[#FAF7F2] dark:bg-[#171513] border border-[#C5A059]/20 text-xs text-[#544D42] dark:text-[#D4CFCA] italic font-serif">
                      <Quote className="w-3.5 h-3.5 text-[#B88E3E] dark:text-[#DFBA73] mb-1 opacity-70" />
                      &ldquo;{celeb.quote}&rdquo;
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#C5A059]/20 flex items-center justify-between">
                  <span className="text-[10.5px] text-[#8C8478] dark:text-[#A6A096] italic">
                    Styled by: {celeb.styledBy}
                  </span>
                  <Link
                    href={`/product/${celeb.productId || "saree-gulabi-chandni"}`}
                    className="text-xs text-[#8C733E] dark:text-[#DFBA73] font-semibold hover:underline flex items-center gap-1"
                  >
                    <span>View Saree</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Celebrity Closet */}
        <div className="mt-14 text-center">
          <Link
            href="/celebrity-closet"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] text-xs font-semibold uppercase tracking-[0.16em] hover:shadow-xl hover:shadow-[#C5A059]/30 transition-all active:scale-95"
          >
            <span>Explore The Full Celebrity Closet</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
