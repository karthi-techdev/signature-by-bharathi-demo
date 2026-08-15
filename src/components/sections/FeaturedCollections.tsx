"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";

export function FeaturedCollections() {
  return (
    <section className="py-24 bg-[#FAF7F2] dark:bg-[#121110] text-[#1D1A16] dark:text-[#FDFBF7] relative overflow-hidden transition-colors duration-300">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#DFBA73]/10 dark:bg-[#DFBA73]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#C5A059]/10 dark:bg-[#C5A059]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#1A1816] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>Curated Haute Couture</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
            Featured Collections
          </h2>

          <div className="luxury-divider max-w-xs mx-auto text-[#B88E3E] dark:text-[#DFBA73]">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
          </div>

          <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096] leading-relaxed font-sans">
            From ethereal translucent organzas to opulent bridal zardozi, explore the quintessential drapes sculpted for moments of royal celebration.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {COLLECTIONS.map((col, index) => (
            <Link
              key={col.id}
              href={`/collections/${col.slug}`}
              className="group relative rounded-3xl overflow-hidden bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/25 hover:border-[#DFBA73] transition-all duration-700 shadow-md hover:shadow-2xl hover:shadow-[#C5A059]/20 flex flex-col justify-end aspect-[3/4]"
            >
              {/* Background Image with Zoom */}
              <Image
                src={col.coverImage}
                alt={col.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-110 brightness-[0.85] dark:brightness-[0.75] group-hover:brightness-[0.7] dark:group-hover:brightness-[0.6]"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#121110] via-[#121110]/50 to-transparent transition-opacity duration-500" />

              {/* Content Overlay */}
              <div className="relative p-6 sm:p-8 space-y-3 z-10 text-[#FDFBF7]">
                <div className="flex items-center justify-between text-[11px] text-[#DFBA73] tracking-widest uppercase font-semibold">
                  <span>0{index + 1} • Collection</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#121110]/80 border border-[#C5A059]/40 text-[10px]">
                    {col.itemCount} Creations
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF8F5] group-hover:text-[#DFBA73] transition-colors leading-tight">
                  {col.title}
                </h3>

                <p className="text-xs text-[#E8E2D9] line-clamp-2 leading-relaxed font-sans font-light">
                  {col.description}
                </p>

                {/* Highlights List */}
                <div className="pt-2 border-t border-[#C5A059]/30 flex items-center justify-between">
                  <span className="text-[11px] text-[#DFBA73] font-medium flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                    Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[10px] text-[#D4CFCA] italic">
                    Chennai Atelier
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
