import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight, Eye, MessageCircle } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { BRAND } from "@/lib/constants";

export const metadata = {
  title: "Haute Couture Editorial Lookbook | Signature by Bharathi",
  description:
    "Explore the high-fashion editorial lookbook by Signature by Bharathi, showcasing seasonal chapters of handcrafted organza and tissue saree drapes.",
};

export default function LookbookPage() {
  const lookbookChapters = [
    {
      chapter: "Chapter I",
      theme: "The Translucent Dawn",
      subtitle: "Ethereal Silk Organzas & Scalloped Silhouettes",
      description:
        "Captured in the soft golden hour of Chennai's heritage coastal estates. Featherweight organzas layered with fine Aari needlecraft that float with natural coastal sea breezes.",
      heroImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1400",
      secondaryImage: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1000",
      productsFeatured: [PRODUCTS[0], PRODUCTS[5]],
    },
    {
      chapter: "Chapter II",
      theme: "Gilded Moonlight & Tissue Regalia",
      subtitle: "Liquid Gold Warp & Regal Zardozi Relief",
      description:
        "Sculpted for grand ballroom celebrations and candlelit wedding receptions. Woven metallic tissue reflects ambient warmth with unmatched luminescence.",
      heroImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1400",
      secondaryImage: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=1000",
      productsFeatured: [PRODUCTS[1], PRODUCTS[2]],
    },
    {
      chapter: "Chapter III",
      theme: "Imperial Crimson & Celestial Azure",
      subtitle: "Fluid Georgettes & Auspicious Beaten Pitta",
      description:
        "Deep jewel tones that celebrate timeless Indian wedding royalty. Hand-faceted crystal scatter evokes constellations against night skies.",
      heroImage: "https://images.unsplash.com/photo-1594750854462-817e7381f215?q=80&w=1400",
      secondaryImage: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=1000",
      productsFeatured: [PRODUCTS[3], PRODUCTS[4]],
    },
  ];

  return (
    <div className="pt-36 sm:pt-40 lg:pt-44 pb-24 bg-[var(--bg-page)] text-[var(--text-primary)] min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#1A1816] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>Seasonal Couture Campaign</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
            The Haute Couture Lookbook
          </h1>

          <div className="luxury-divider max-w-xs mx-auto text-[#B88E3E] dark:text-[#DFBA73]">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
          </div>

          <p className="text-xs sm:text-base text-[#544D42] dark:text-[#D4CFCA] leading-relaxed font-sans font-light">
            An editorial visual narrative celebrating the intersection of centuries-old South Indian artisanal techniques with contemporary luxury silhouettes.
          </p>
        </div>

        {/* Lookbook Chapters */}
        <div className="space-y-32">
          {lookbookChapters.map((ch, idx) => (
            <div key={ch.chapter} className="space-y-10">
              {/* Chapter Header */}
              <div className="border-b border-[#C5A059]/30 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-[0.3em] text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                    {ch.chapter} • Editorial Series
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] dark:text-[#FAF8F5]">
                    {ch.theme}
                  </h2>
                  <p className="text-xs text-[#8C733E] dark:text-[#DFBA73] font-serif italic font-medium">
                    {ch.subtitle}
                  </p>
                </div>
                <p className="text-xs text-[#6B6358] dark:text-[#A6A096] max-w-md font-sans leading-relaxed">
                  {ch.description}
                </p>
              </div>

              {/* Large Editorial Imagery Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Hero Image (7 cols) */}
                <div className="lg:col-span-7 relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#FAF7F2] dark:bg-[#171513] border border-[#C5A059]/30 shadow-2xl group">
                  <Image
                    src={ch.heroImage}
                    alt={`${ch.theme} editorial showcase`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121110] via-transparent to-transparent" />
                </div>

                {/* Secondary Image & Shoppable Highlights (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#FAF7F2] dark:bg-[#171513] border border-[#C5A059]/30 shadow-xl group">
                    <Image
                      src={ch.secondaryImage}
                      alt={`${ch.theme} detail shoot`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Featured Products Cards */}
                  <div className="space-y-3">
                    <p className="text-[11px] uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                      Featured in this Look
                    </p>
                    <div className="space-y-2.5">
                      {ch.productsFeatured.map((p) => (
                        <div
                          key={p.id}
                          className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/25 hover:border-[#DFBA73] transition-all flex items-center justify-between group/p shadow-xs"
                        >
                          <div className="min-w-0 pr-4">
                            <span className="text-[10px] text-[#8C733E] dark:text-[#DFBA73] tracking-widest uppercase block font-medium">
                              {p.fabric}
                            </span>
                            <h4 className="font-serif text-sm text-[#1C1A17] dark:text-[#FAF8F5] truncate group-hover/p:text-[#8C733E] dark:group-hover/p:text-[#DFBA73] transition-colors">
                              {p.name}
                            </h4>
                          </div>

                          <Link
                            href={`/product/${p.id}`}
                            className="px-4 py-2 rounded-full bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/40 text-[#8C733E] dark:text-[#DFBA73] text-xs font-semibold hover:bg-[#C5A059] hover:text-[#121110] transition-colors flex items-center gap-1.5 flex-shrink-0"
                          >
                            <span>Inspect</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Lookbook Styling Inquiry */}
        <div className="mt-28 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#FAF7F2] to-[#F4EFEB] dark:from-[#201D19] dark:via-[#2B251E] dark:to-[#1F1B17] border border-[#DFBA73]/40 shadow-xl text-center space-y-4 max-w-3xl mx-auto">
          <Sparkles className="w-8 h-8 text-[#8C733E] dark:text-[#DFBA73] mx-auto" />
          <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A17] dark:text-[#FAF8F5]">
            Custom Bridal Trousseau Styling
          </h3>
          <p className="text-xs sm:text-sm text-[#544D42] dark:text-[#D4CFCA] leading-relaxed max-w-lg mx-auto">
            Work directly with our creative directors to curate a cohesive wardrobe for your Muhurtham, Sangeet, Reception, and Haldi functions.
          </p>
          <div className="pt-2">
            <Link
              href="/bridal-consultation"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] text-xs font-semibold uppercase tracking-wider hover:shadow-xl hover:shadow-[#C5A059]/30 transition-all shadow-md"
            >
              <span>Schedule Trousseau Styling</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
