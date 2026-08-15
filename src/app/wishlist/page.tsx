"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Trash2,
  MessageCircle,
  Sparkles,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { useWishlist } from "@/components/common/WishlistProvider";
import { useCurrency } from "@/components/common/CurrencyProvider";
import { getWhatsAppWishlistUrl, getWhatsAppProductUrl } from "@/lib/utils";

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist, clearWishlist, totalCount } =
    useWishlist();
  const { format, currentCurrency } = useCurrency();

  const totalValueINR = wishlistItems.reduce((acc, p) => acc + p.priceINR, 0);

  const handleShareAllWhatsApp = () => {
    if (wishlistItems.length === 0) return;
    const url = getWhatsAppWishlistUrl(wishlistItems, currentCurrency);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="pt-36 sm:pt-40 lg:pt-44 pb-24 bg-[var(--bg-page)] text-[var(--text-primary)] min-h-screen transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#1A1816] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Personal Trousseau Wishlist</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
            Saved Couture Pieces ({totalCount})
          </h1>

          <div className="luxury-divider max-w-xs mx-auto text-[#B88E3E] dark:text-[#DFBA73]">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
          </div>

          <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096] leading-relaxed font-sans">
            Review your shortlisted heirloom sarees and connect directly with our Chennai atelier to verify fabric availability and custom blouse measurements.
          </p>
        </div>

        {wishlistItems.length > 0 ? (
          <div className="space-y-8">
            {/* Wishlist Action Ribbon */}
            <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/30 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[#7A7367] dark:text-[#A6A096] uppercase tracking-wider block">
                  Total Curated Investment
                </span>
                <span className="font-serif text-2xl font-bold text-[#1C1A17] dark:text-[#FAF8F5]">
                  {format(totalValueINR)}
                </span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={clearWishlist}
                  className="px-4 py-2.5 rounded-xl border border-[#6E1B26]/40 text-[#6E1B26] dark:text-[#D9A7A7] hover:bg-[#6E1B26]/10 text-xs transition-colors flex items-center gap-1.5 font-medium"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>

                <button
                  onClick={handleShareAllWhatsApp}
                  className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] font-semibold text-xs uppercase tracking-wider hover:shadow-lg hover:shadow-[#C5A059]/30 transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire All on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Wishlist Items List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((product) => (
                <div
                  key={product.id}
                  className="group bg-[#FFFFFF] dark:bg-[#171513] rounded-3xl overflow-hidden border border-[#C5A059]/25 hover:border-[#DFBA73] transition-all flex flex-col justify-between shadow-md"
                >
                  {/* Image */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4EFEB] dark:bg-[#201D19]">
                    <Image
                      src={product.images[0].url}
                      alt={product.name}
                      fill
                      className="object-cover object-top"
                    />

                    {/* Delete button */}
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-[#FFFFFF]/90 dark:bg-[#121110]/80 text-[#6E1B26] dark:text-[#D9A7A7] hover:bg-[#6E1B26] hover:text-white border border-[#C5A059]/30 transition-all shadow-sm"
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10.5px] uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                        {product.fabric} • {product.categoryLabel}
                      </span>
                      <h3 className="font-serif text-lg text-[#1C1A17] dark:text-[#FAF8F5] mt-0.5 line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="font-serif text-base font-bold text-[#1C1A17] dark:text-[#FAF8F5] mt-1">
                        {format(product.priceINR)}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#C5A059]/20 flex gap-2">
                      <Link
                        href={`/product/${product.id}`}
                        className="flex-1 py-2 rounded-xl bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/30 text-xs text-[#8C733E] dark:text-[#DFBA73] hover:bg-[#EFE9DF] text-center font-medium"
                      >
                        Inspect
                      </Link>
                      <a
                        href={getWhatsAppProductUrl(product)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 rounded-xl bg-[#C5A059] text-[#121110] text-xs text-center font-semibold hover:bg-[#DFBA73] flex items-center justify-center gap-1 shadow-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20 bg-[#FFFFFF] dark:bg-[#171513] rounded-3xl border border-[#C5A059]/25 p-8 max-w-xl mx-auto space-y-5 shadow-xl">
            <div className="w-16 h-16 rounded-full bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] flex items-center justify-center mx-auto">
              <ShoppingBag className="w-8 h-8" />
            </div>

            <h3 className="font-serif text-2xl text-[#1C1A17] dark:text-[#FAF8F5]">
              Your Wishlist is Empty
            </h3>

            <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096] leading-relaxed">
              Explore our handcrafted Organza sarees, bridal Zardozi collections, and celebrity looks. Tap the heart icon on any creation to curate your bespoke trousseau.
            </p>

            <div className="pt-2">
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] text-xs font-semibold uppercase tracking-wider hover:shadow-xl hover:shadow-[#C5A059]/30 transition-all shadow-md"
              >
                <span>Explore Saree Collections</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
