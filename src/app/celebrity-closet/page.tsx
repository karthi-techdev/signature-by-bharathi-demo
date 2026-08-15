import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Quote, ArrowRight, Star } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { CELEBRITY_LOOKS } from "@/data/celebrities";
import { BRAND } from "@/lib/constants";

export const metadata = {
  title: "Celebrity Closet & Red Carpet Looks | Signature by Bharathi",
  description:
    "Explore the iconic celebrity sarees and red carpet looks designed by Signature by Bharathi, worn by South Indian cinema stars and fashion icons.",
};

export default function CelebrityClosetPage() {
  return (
    <div className="pt-36 sm:pt-40 lg:pt-44 pb-24 bg-[var(--bg-page)] text-[var(--text-primary)] min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#1A1816] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>Red Carpet PR & Editorial</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
            The Celebrity Closet
          </h1>

          <div className="luxury-divider max-w-xs mx-auto text-[#B88E3E] dark:text-[#DFBA73]">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
          </div>

          <p className="text-xs sm:text-base text-[#544D42] dark:text-[#D4CFCA] leading-relaxed font-sans font-light">
            Celebrated by South Indian cinema actresses, leading fashion stylists, and runway icons for film promotions, SIIMA awards, and high-fashion magazine covers.
          </p>
        </div>

        {/* Celebrity Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CELEBRITY_LOOKS.map((celeb) => (
            <div
              key={celeb.id}
              className="group bg-[#FFFFFF] dark:bg-[#171513] rounded-3xl overflow-hidden border border-[#C5A059]/30 hover:border-[#DFBA73] transition-all duration-500 shadow-xl flex flex-col justify-between"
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

                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#121110]/85 backdrop-blur-md border border-[#C5A059]/40 text-[#DFBA73] text-[10px] uppercase tracking-wider font-semibold">
                  {celeb.tag}
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#8C733E] dark:text-[#DFBA73]">
                    <span className="font-serif text-xl text-[#1C1A17] dark:text-[#FAF8F5]">
                      {celeb.celebrityName}
                    </span>
                    <span className="text-[11px] text-[#6B6358] dark:text-[#A6A096]">
                      {celeb.role}
                    </span>
                  </div>

                  <p className="text-xs text-[#8C733E] dark:text-[#DFBA73] font-serif font-medium">
                    {celeb.outfitName}
                  </p>

                  <p className="text-[11px] text-[#7A7367] dark:text-[#8A8378]">
                    Event: {celeb.event}
                  </p>

                  <p className="text-[11px] text-[#6B6358] dark:text-[#A6A096]">
                    Fabric: {celeb.outfitFabric}
                  </p>

                  {celeb.quote && (
                    <div className="relative mt-3 p-3.5 rounded-2xl bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/20 text-xs text-[#544D42] dark:text-[#D4CFCA] italic font-serif">
                      <Quote className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73] mb-1 opacity-70" />
                      &ldquo;{celeb.quote}&rdquo;
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#C5A059]/20 flex items-center justify-between">
                  <span className="text-[11px] text-[#7A7367] dark:text-[#A6A096] italic">
                    Styled by: {celeb.styledBy}
                  </span>
                  <Link
                    href={`/product/${celeb.productId || "saree-gulabi-chandni"}`}
                    className="text-xs text-[#8C733E] dark:text-[#DFBA73] font-semibold hover:underline flex items-center gap-1"
                  >
                    <span>Shop Look</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PR & Celebrity Stylist Callout */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#FAF7F2] to-[#F4EFEB] dark:from-[#201D19] dark:via-[#2B251E] dark:to-[#1F1B17] border border-[#C5A059]/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left max-w-xl">
            <span className="text-xs uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-semibold">
              Celebrity & Press Inquiries
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A17] dark:text-[#FAF8F5]">
              Styling for Audio Launches, Films & Awards?
            </h3>
            <p className="text-xs sm:text-sm text-[#544D42] dark:text-[#D4CFCA] leading-relaxed">
              Our Chennai salon coordinates directly with celebrity stylists and production houses for customized event styling and express turnarounds.
            </p>
          </div>

          <a
            href={`mailto:${BRAND.email}?subject=Celebrity%20Styling%20PR%20Inquiry`}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] text-xs font-semibold uppercase tracking-wider flex-shrink-0 shadow-md"
          >
            Contact Stylist PR Desk
          </a>
        </div>
      </div>
    </div>
  );
}
