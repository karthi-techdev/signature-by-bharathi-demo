import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Heart, Scissors, Crown, ShieldCheck, ArrowRight, MapPin, Globe } from "lucide-react";
import { BRAND } from "@/lib/constants";

export const metadata = {
  title: "Our Story & Founders | Sangeetha & Divya Bharathi",
  description:
    "Discover the story behind Signature by Bharathi, Chennai's boutique luxury couture house founded by Sangeetha & Divya Bharathi.",
};

export default function AboutPage() {
  return (
    <div className="pt-36 sm:pt-40 lg:pt-44 pb-24 bg-[var(--bg-page)] text-[var(--text-primary)] min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#1A1816] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>The Couture Legacy</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
            Where Sacred Craft Meets Contemporary Grace
          </h1>

          <div className="luxury-divider max-w-xs mx-auto text-[#B88E3E] dark:text-[#DFBA73]">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
          </div>

          <p className="text-xs sm:text-base text-[#544D42] dark:text-[#D4CFCA] leading-relaxed font-sans font-light">
            Founded in Chennai by <strong className="text-[#8C733E] dark:text-[#DFBA73]">Sangeetha Bharathi & Divya Bharathi</strong>, Signature by Bharathi was born from a singular passion: to liberate traditional South Indian drapes from heavy stiffness into weightless, unforgettable poetry.
          </p>
        </div>

        {/* Founders Spotlight Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[#FFFFFF] dark:bg-[#171513] rounded-3xl p-8 sm:p-12 border border-[#C5A059]/30 shadow-xl mb-24">
          <div className="lg:col-span-6 relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#F4EFEB] dark:bg-[#1F1C18] border border-[#C5A059]/30">
            <Image
              src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop"
              alt="Founders Sangeetha & Divya Bharathi Atelier Portrait"
              fill
              priority
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121110] via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#171513]/90 backdrop-blur-md border border-[#C5A059]/40 text-xs">
              <p className="font-serif text-base text-[#FAF8F5]">
                Sangeetha Bharathi & Divya Bharathi
              </p>
              <p className="text-[11px] text-[#DFBA73] mt-0.5 font-medium">
                Co-Founders & Creative Directors • Chennai Atelier
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                The Inception
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] dark:text-[#FAF8F5]">
                Reimagining the Indian Saree for the Global Woman
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#544D42] dark:text-[#D4CFCA] leading-relaxed font-sans font-light">
              Growing up surrounded by the rich weaving clusters of Tamil Nadu, Sangeetha and Divya observed a growing disconnect for the modern generation: young women adored the sacred heritage of sarees, but felt encumbered by rigid weights and repetitive designs.
            </p>

            <p className="text-xs sm:text-sm text-[#544D42] dark:text-[#D4CFCA] leading-relaxed font-sans font-light">
              Starting from a private styling salon on Boat Club Road in Chennai, they began experimenting with pure 450-gram organzas, gossamer metallic tissues, and handcrafted scalloped cutwork borders. Each piece combined traditional tambour Aari needlework with Parisian lightness.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#1B1916] border border-[#C5A059]/20 shadow-xs">
                <p className="font-serif text-2xl font-bold text-[#8C733E] dark:text-[#DFBA73]">100%</p>
                <p className="text-[11px] text-[#7A7367] dark:text-[#A6A096] mt-0.5 font-medium">Handcrafted in Tamil Nadu Guilds</p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#1B1916] border border-[#C5A059]/20 shadow-xs">
                <p className="font-serif text-2xl font-bold text-[#8C733E] dark:text-[#DFBA73]">25+ Countries</p>
                <p className="text-[11px] text-[#7A7367] dark:text-[#A6A096] mt-0.5 font-medium">Global Brides & Diaspora Styled</p>
              </div>
            </div>
          </div>
        </div>

        {/* Slow Fashion & Artisan Manifesto */}
        <div id="artisans" className="mb-24 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] text-[#8C733E] dark:text-[#DFBA73] font-semibold">
              Slow Couture Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] dark:text-[#FAF8F5]">
              The Anatomy of Slow Craftsmanship
            </h2>
            <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096]">
              We reject mass factory printing. Every single Signature by Bharathi saree is made-to-order with zero textile waste.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="p-8 rounded-3xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/25 shadow-md space-y-4">
              <div className="p-3 w-fit rounded-2xl bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73]">
                <Scissors className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl text-[#1C1A17] dark:text-[#FAF8F5]">Ethical Generational Wages</h3>
              <p className="text-xs text-[#6B6358] dark:text-[#A6A096] leading-relaxed">
                We directly employ master Aari and Zardozi artisans across Tamil Nadu, paying 2.5x above industry standard to preserve indigenous handloom skills.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/25 shadow-md space-y-4">
              <div className="p-3 w-fit rounded-2xl bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73]">
                <Crown className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl text-[#1C1A17] dark:text-[#FAF8F5]">Pure Handloom & Real Zari</h3>
              <p className="text-xs text-[#6B6358] dark:text-[#A6A096] leading-relaxed">
                Only authentic silk organza, Kanchipuram tissue blends, and tested metallic gold cords touch our cutting tables.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/25 shadow-md space-y-4">
              <div className="p-3 w-fit rounded-2xl bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73]">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl text-[#1C1A17] dark:text-[#FAF8F5]">Zero-Waste Made to Measure</h3>
              <p className="text-xs text-[#6B6358] dark:text-[#A6A096] leading-relaxed">
                By producing only customized orders and small heirloom batches, we generate zero unsold fast-fashion landfill waste.
              </p>
            </div>
          </div>
        </div>

        {/* Atelier Location & Invitation */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#FAF7F2] to-[#F4EFEB] dark:from-[#201D19] dark:via-[#2B251E] dark:to-[#1F1B17] border border-[#C5A059]/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left max-w-xl">
            <span className="text-xs uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-semibold">
              Chennai Atelier Experience
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A17] dark:text-[#FAF8F5]">
              Experience Haute Couture in Person
            </h3>
            <p className="text-xs sm:text-sm text-[#544D42] dark:text-[#D4CFCA] leading-relaxed">
              We welcome brides and couture connoisseurs to our private Boat Club Road studio in Chennai for exclusive fabric draping and bespoke consultations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link
              href="/bridal-consultation"
              className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] text-xs font-semibold uppercase tracking-wider text-center shadow-md"
            >
              Book Atelier Visit
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-full bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/40 text-[#8C733E] dark:text-[#DFBA73] text-xs font-semibold uppercase tracking-wider text-center hover:bg-[#FAF7F2] dark:hover:bg-[#201D19]"
            >
              Contact & Map
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
