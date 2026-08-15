"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Sparkles, MessageCircle, Heart, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { Product } from "@/types";
import { useCurrency } from "@/components/common/CurrencyProvider";
import { useWishlist } from "@/components/common/WishlistProvider";
import { getWhatsAppProductUrl } from "@/lib/utils";

interface ProductQuickViewModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductQuickViewModal({
  product,
  isOpen,
  onClose,
}: ProductQuickViewModalProps) {
  const { format } = useCurrency();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isFavorited = isInWishlist(product.id);

  const handleWhatsApp = () => {
    const url = getWhatsAppProductUrl(product);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#FAF7F2]/90 dark:bg-[#121110]/80 text-[#8C733E] dark:text-[#DFBA73] hover:bg-[#C5A059] hover:text-[#121110] border border-[#C5A059]/30 transition-all"
          aria-label="Close preview"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product Images (Gallery) */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between bg-[#FAF7F2] dark:bg-[#121110] border-b md:border-b-0 md:border-r border-[#C5A059]/20">
          <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#F4EFEB] dark:bg-[#201D19]">
            <Image
              src={product.images[selectedImgIndex]?.url || product.images[0].url}
              alt={product.name}
              fill
              className="object-cover object-top transition-all duration-500"
            />

            {product.isCelebrityFavorite && (
              <div className="absolute top-3 left-3 bg-[#121110]/85 backdrop-blur-md border border-[#C5A059]/40 text-[#DFBA73] text-[10px] px-3 py-1 rounded-full flex items-center gap-1 font-medium">
                <Sparkles className="w-3 h-3" />
                Celebrity Red Carpet Pick
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2.5 mt-4 overflow-x-auto p-1 scrollbar-none">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImgIndex(idx)}
                  className={`relative w-16 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all cursor-pointer ${
                    selectedImgIndex === idx
                      ? "border-[#DFBA73] shadow-md shadow-[#C5A059]/30 ring-2 ring-[#DFBA73]/50"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details & Concierge Actions */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto text-[#1C1A17] dark:text-[#FDFBF7]">
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                <span>{product.fabric}</span>
                <span>•</span>
                <span>{product.categoryLabel}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1A17] dark:text-[#FAF8F5] mt-1">
                {product.name}
              </h2>
              <p className="text-xs text-[#6B6358] dark:text-[#9E988F] mt-1 font-sans">
                {product.subtitle}
              </p>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 py-2 border-y border-[#C5A059]/20">
              <span className="font-serif text-2xl font-bold text-[#1C1A17] dark:text-[#FAF8F5]">
                {format(product.priceINR)}
              </span>
              {product.originalPriceINR && (
                <span className="text-sm text-[#8C8478] dark:text-[#7A746D] line-through">
                  {format(product.originalPriceINR)}
                </span>
              )}
              <span className="text-[11px] text-[#7A7367] dark:text-[#A6A096] ml-auto">
                SKU: {product.sku}
              </span>
            </div>

            {/* Description */}
            <p className="text-xs text-[#544D42] dark:text-[#D4CFCA] leading-relaxed">
              {product.description}
            </p>

            {/* Key Specs */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/20">
                <p className="text-[10px] uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                  Craftsmanship
                </p>
                <p className="text-xs font-serif text-[#1C1A17] dark:text-[#FAF8F5] mt-0.5">
                  {product.crafts[0]}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/20">
                <p className="text-[10px] uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                  Artisan Time
                </p>
                <p className="text-xs font-serif text-[#1C1A17] dark:text-[#FAF8F5] mt-0.5 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#8C733E] dark:text-[#DFBA73]" />
                  {product.craftDetails.artisanHours} Hours
                </p>
              </div>
            </div>

            {/* Trust highlights */}
            <div className="space-y-1.5 text-xs text-[#6B6358] dark:text-[#A6A096] pt-1">
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73]" />
                Includes unstitched designer blouse fabric & fall pico
              </p>
              <p className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73]" />
                Worldwide insured DHL delivery & custom dyeing available
              </p>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-6 space-y-3">
            <div className="flex gap-3">
              <button
                onClick={handleWhatsApp}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] font-semibold text-xs uppercase tracking-wider hover:shadow-lg hover:shadow-[#C5A059]/30 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire on WhatsApp</span>
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3 rounded-xl border transition-colors ${
                  isFavorited
                    ? "bg-[#6E1B26] text-white border-[#6E1B26]"
                    : "bg-[#FAF7F2] dark:bg-transparent border-[#C5A059]/40 text-[#8C733E] dark:text-[#DFBA73] hover:bg-[#FAF7F2] dark:hover:bg-[#25221E]"
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${isFavorited ? "fill-current" : ""}`} />
              </button>
            </div>

            <Link
              href={`/product/${product.id}`}
              onClick={onClose}
              className="w-full py-2 text-center text-xs text-[#8C733E] dark:text-[#DFBA73] hover:underline flex items-center justify-center gap-1 font-semibold"
            >
              <span>View Full Couture Details, Zoom & Sizing Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
