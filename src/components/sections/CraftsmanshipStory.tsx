"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  Scissors,
  Crown,
  Layers,
  Diamond,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { CRAFTSMANSHIP_STORIES } from "@/data/craftsmanship";
import Link from "next/link";

export function CraftsmanshipStory() {
  const [selectedCraftIndex, setSelectedCraftIndex] = useState(0);
  const activeCraft = CRAFTSMANSHIP_STORIES[selectedCraftIndex];

  const getCraftIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Scissors className="w-4 h-4" />;
      case 1:
        return <Crown className="w-4 h-4" />;
      case 2:
        return <Sparkles className="w-4 h-4" />;
      case 3:
        return <Layers className="w-4 h-4" />;
      default:
        return <Diamond className="w-4 h-4" />;
    }
  };

  return (
    <section className="py-24 bg-[#F4EFEB] dark:bg-[#171513] text-[#1D1A16] dark:text-[#FDFBF7] relative border-y border-[#C5A059]/25 overflow-hidden transition-colors duration-300">
      {/* Ambient background decoration */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-[#DFBA73]/10 dark:bg-[#DFBA73]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAE2D5] dark:bg-[#201D19] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>Heirloom Artistry</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
            Our Artisans Create Timeless Stories
          </h2>

          <div className="luxury-divider max-w-xs mx-auto text-[#B88E3E] dark:text-[#DFBA73]">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
          </div>

          <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096] leading-relaxed font-sans">
            Every motif, bead, and metallic thread on a Signature by Bharathi creation represents generations of slow, unhurried Indian craft mastery.
          </p>
        </div>

        {/* Interactive Craft Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {CRAFTSMANSHIP_STORIES.map((craft, idx) => (
            <button
              key={craft.id}
              onClick={() => setSelectedCraftIndex(idx)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-serif tracking-wider uppercase transition-all duration-300 ${
                selectedCraftIndex === idx
                  ? "bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] font-semibold shadow-lg shadow-[#C5A059]/25 scale-105"
                  : "bg-[#FFFFFF] dark:bg-[#201D19] border border-[#C5A059]/30 text-[#6B6358] dark:text-[#D4CFCA] hover:border-[#DFBA73] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF]"
              }`}
            >
              {getCraftIcon(idx)}
              <span>{craft.name}</span>
            </button>
          ))}
        </div>

        {/* Split Layout: Craft Detail Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FFFFFF] dark:bg-[#121110] rounded-3xl p-6 sm:p-10 border border-[#C5A059]/30 shadow-xl">
          {/* Left: High-res Artisan Photo */}
          <div className="lg:col-span-6 relative aspect-[4/3] sm:aspect-[4/3] lg:aspect-[5/4] rounded-2xl overflow-hidden bg-[#F4EFEB] dark:bg-[#1F1C18] border border-[#C5A059]/25">
            <Image
              src={activeCraft.heroImage}
              alt={activeCraft.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 ease-out hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121110] via-transparent to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#171513]/85 backdrop-blur-md border border-[#C5A059]/30 text-xs">
              <div className="flex items-center justify-between text-[#DFBA73] font-medium">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {activeCraft.heritageRegion}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {activeCraft.hoursRequired}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Craft Story & Narrative */}
          <div className="lg:col-span-6 space-y-6 lg:pl-6">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                Technique 0{selectedCraftIndex + 1}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#1C1A17] dark:text-[#FAF8F5] mt-1">
                {activeCraft.name}
              </h3>
              <p className="text-sm text-[#8C733E] dark:text-[#DFBA73] font-serif italic mt-1">
                &ldquo;{activeCraft.shortDesc}&rdquo;
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#544D42] dark:text-[#D4CFCA] leading-relaxed font-sans font-light">
              {activeCraft.longDesc}
            </p>

            {/* Signature Features List */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#1B1916] border border-[#C5A059]/20">
                <CheckCircle2 className="w-4 h-4 text-[#B88E3E] dark:text-[#DFBA73] flex-shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="text-[#8C733E] dark:text-[#DFBA73] font-semibold">Signature Feature: </span>
                  <span className="text-[#1C1A17] dark:text-[#FAF8F5]">{activeCraft.signatureFeature}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#1B1916] border border-[#C5A059]/20">
                <Sparkles className="w-4 h-4 text-[#B88E3E] dark:text-[#DFBA73] flex-shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="text-[#8C733E] dark:text-[#DFBA73] font-semibold">Artisan Guild: </span>
                  <span className="text-[#1C1A17] dark:text-[#FAF8F5]">{activeCraft.artisanDetail}</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/about#artisans"
                className="text-xs font-semibold uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF] flex items-center gap-2 group transition-colors"
              >
                <span>Read Full Craft Manifesto</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
