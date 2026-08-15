"use client";

import React from "react";
import Link from "next/link";
import {
  Calendar,
  Palette,
  Ruler,
  Sparkles,
  PackageCheck,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export function BridalTimeline() {
  const steps = [
    {
      number: "01",
      icon: <Calendar className="w-5 h-5" />,
      title: "Private Consultation",
      tagline: "Virtual Zoom or In-Studio at Boat Club Road",
      desc: "Connect 1-on-1 with Founders Sangeetha & Divya Bharathi to discuss your wedding themes, venue lighting, and personal aesthetic vision.",
    },
    {
      number: "02",
      icon: <Palette className="w-5 h-5" />,
      title: "Design & Swatch Selection",
      tagline: "Custom Dyes, Zari & Motifs",
      desc: "We formulate personalized color palettes, curate fabric swatches (pure organza, tissue, georgette), and sketch custom border embroideries.",
    },
    {
      number: "03",
      icon: <Ruler className="w-5 h-5" />,
      title: "Precision Sizing & Monograms",
      tagline: "12-Point Anatomical Patterning",
      desc: "Senior master cutters record your exact contours for the blouse, corset structure, and personalized wedding initials embroidered into the latkans.",
    },
    {
      number: "04",
      icon: <Sparkles className="w-5 h-5" />,
      title: "Master Artisan Handcrafting",
      tagline: "80 - 180 Hours of Pure Aari & Zardozi",
      desc: "Our guild of generational artisans in Chennai painstakingly hands-stitches each floral contour, crystal cluster, and scalloped border.",
    },
    {
      number: "05",
      icon: <PackageCheck className="w-5 h-5" />,
      title: "Heirloom Packaging & Delivery",
      tagline: "Insured Doorstep Shipping Worldwide",
      desc: "Unbox your custom bridal couture in our velvet-lined keepsake chest, delivered directly to your doorstep in India, USA, UK, SG, or UAE.",
    },
  ];

  return (
    <section className="py-24 bg-[#FAF7F2] dark:bg-[#121110] text-[#1D1A16] dark:text-[#FDFBF7] relative overflow-hidden transition-colors duration-300">
      {/* Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#DFBA73]/10 dark:bg-[#DFBA73]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#1A1816] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>The Bridal Journey</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
            The Bespoke Bridal Experience
          </h2>

          <div className="luxury-divider max-w-xs mx-auto text-[#B88E3E] dark:text-[#DFBA73]">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
          </div>

          <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096] leading-relaxed font-sans">
            From initial sketch to your wedding day walk down the aisle, we guide you through an intimate 5-step couture journey.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="relative p-6 rounded-3xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/30 hover:border-[#DFBA73] transition-all duration-500 shadow-md hover:shadow-xl flex flex-col justify-between group"
            >
              {/* Step Number & Icon */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-bold text-[#B88E3E]/60 dark:text-[#DFBA73]/50 group-hover:text-[#B88E3E] dark:group-hover:text-[#DFBA73] transition-colors">
                    {step.number}
                  </span>
                  <div className="p-2.5 rounded-2xl bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] group-hover:bg-[#C5A059] group-hover:text-[#121110] transition-colors">
                    {step.icon}
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-lg text-[#1C1A17] dark:text-[#FAF8F5] group-hover:text-[#B88E3E] dark:group-hover:text-[#DFBA73] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[11px] text-[#8C733E] dark:text-[#DFBA73] font-medium mt-0.5 font-serif italic">
                    {step.tagline}
                  </p>
                </div>

                <p className="text-xs text-[#6B6358] dark:text-[#A6A096] leading-relaxed font-sans font-light">
                  {step.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#C5A059]/20 flex items-center justify-between text-[10px] text-[#8C8478] dark:text-[#7A746D]">
                <span>Step 0{idx + 1} of 05</span>
                <ShieldCheck className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
              </div>
            </div>
          ))}
        </div>

        {/* Bridal Booking Callout Banner */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#201D19] via-[#2B251E] to-[#1F1B17] text-[#FDFBF7] border border-[#DFBA73]/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF8F5]">
              Planning Your Wedding or Reception?
            </h3>
            <p className="text-xs sm:text-sm text-[#DFBA73] font-light max-w-xl">
              Reserve your personalized consultation slot with Sangeetha & Divya Bharathi. Limited bespoke slots available each month.
            </p>
          </div>

          <Link
            href="/bridal-consultation"
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] text-xs font-semibold uppercase tracking-[0.16em] hover:shadow-xl hover:shadow-[#C5A059]/35 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 flex-shrink-0"
          >
            <span>Schedule Bridal Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
