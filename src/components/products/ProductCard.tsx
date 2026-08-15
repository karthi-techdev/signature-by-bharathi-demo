"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Sparkles, MessageCircle, Eye, ShieldCheck } from "lucide-react";
import { Product } from "@/types";
import { useCurrency } from "@/components/common/CurrencyProvider";
import { useWishlist } from "@/components/common/WishlistProvider";
import { getWhatsAppProductUrl } from "@/lib/utils";
import { ProductQuickViewModal } from "./ProductQuickViewModal";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { format } = useCurrency();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isFavorited = isInWishlist(product.id);
  const mainImage = product.images[0]?.url || "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800";
  const hoverImage = product.images[1]?.url || mainImage;

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = getWhatsAppProductUrl(product);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsQuickViewOpen(true);
  };

  return (
    <>
      <div
        className="group relative flex flex-col bg-[#FFFFFF] dark:bg-[#171513] rounded-2xl overflow-hidden border border-[#C5A059]/25 hover:border-[#DFBA73] transition-all duration-500 shadow-md hover:shadow-2xl hover:shadow-[#C5A059]/15"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container with Aspect Ratio */}
        <Link href={`/product/${product.id}`} className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4EFEB] dark:bg-[#201D19] block">
          {/* Main Image */}
          <Image
            src={mainImage}
            alt={product.images[0]?.alt || product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
            className={`object-cover object-top transition-all duration-700 ease-out ${
              isHovered && product.images.length > 1
                ? "opacity-0 scale-105"
                : "opacity-100 scale-100"
            }`}
          />

          {/* Alternate Hover Image */}
          {product.images.length > 1 && (
            <Image
              src={hoverImage}
              alt={product.images[1]?.alt || `${product.name} detail`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`object-cover object-top transition-all duration-700 ease-out ${
                isHovered ? "opacity-100 scale-105" : "opacity-0 scale-100"
              }`}
            />
          )}

          {/* Badges Overlay */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.isCelebrityFavorite && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-[#121110]/85 backdrop-blur-md text-[#DFBA73] border border-[#C5A059]/50 shadow-md">
                <Sparkles className="w-2.5 h-2.5" />
                Celebrity Style
              </span>
            )}
            {product.isBestSeller && !product.isCelebrityFavorite && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-[#121110]/85 backdrop-blur-md text-[#F5EFEB] border border-[#C5A059]/40 shadow-md">
                Best Seller
              </span>
            )}
            {product.readyToShip && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-medium tracking-wider uppercase bg-emerald-950/80 backdrop-blur-md text-emerald-300 border border-emerald-500/40">
                Ready to Ship
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistClick}
            className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md border transition-all duration-300 z-10 ${
              isFavorited
                ? "bg-[#6E1B26] text-white border-[#6E1B26] shadow-lg scale-110"
                : "bg-[#FFFFFF]/80 dark:bg-[#121110]/70 text-[#B88E3E] dark:text-[#DFBA73] border-[#C5A059]/40 hover:bg-[#FFFFFF] dark:hover:bg-[#121110] hover:scale-110"
            }`}
            aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart
              className={`w-4 h-4 transition-transform ${
                isFavorited ? "fill-current scale-110" : ""
              }`}
            />
          </button>

          {/* Quick Actions Hover Drawer */}
          <div
            className={`absolute inset-x-3 bottom-3 flex gap-2 transition-all duration-300 z-10 ${
              isHovered
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-3 pointer-events-none"
            }`}
          >
            <button
              onClick={handleQuickViewClick}
              className="flex-1 py-2.5 px-3 rounded-xl bg-[#FAF7F2]/95 dark:bg-[#171513]/90 backdrop-blur-md border border-[#C5A059]/40 text-[#1D1A16] dark:text-[#FAF8F5] text-xs font-medium hover:bg-[#FFFFFF] dark:hover:bg-[#25221E] hover:text-[#B88E3E] dark:hover:text-[#DFBA73] transition-all flex items-center justify-center gap-1.5 shadow-lg"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Quick View</span>
            </button>

            <button
              onClick={handleWhatsAppClick}
              className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] text-xs font-semibold hover:shadow-lg hover:shadow-[#C5A059]/30 transition-all flex items-center justify-center gap-1.5 active:scale-95"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Enquire</span>
            </button>
          </div>
        </Link>

        {/* Product Details Card Footer */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] text-[#8C733E] dark:text-[#DFBA73] tracking-widest uppercase mb-1 font-medium">
              <span>{product.fabric}</span>
              <span className="text-[#8C8478] dark:text-[#8A8378]">{product.crafts[0]}</span>
            </div>

            <Link href={`/product/${product.id}`} className="block group/title">
              <h3 className="font-serif text-base sm:text-lg font-normal text-[#1C1A17] dark:text-[#FAF8F5] group-hover/title:text-[#B88E3E] dark:group-hover/title:text-[#DFBA73] transition-colors line-clamp-1">
                {product.name}
              </h3>
            </Link>

            <p className="text-xs text-[#6B6358] dark:text-[#9E988F] mt-1 line-clamp-1 font-sans">
              {product.subtitle}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-[#C5A059]/20 flex items-center justify-between">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-base sm:text-lg font-semibold text-[#1C1A17] dark:text-[#FAF8F5]">
                  {format(product.priceINR)}
                </span>
                {product.originalPriceINR && (
                  <span className="text-xs text-[#8C8478] dark:text-[#7A746D] line-through">
                    {format(product.originalPriceINR)}
                  </span>
                )}
              </div>
              <p className="text-[10px] text-[#8C8478] dark:text-[#A6A096] flex items-center gap-1 mt-0.5 font-medium">
                <ShieldCheck className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
                Custom fit available
              </p>
            </div>

            {/* Direct Mobile WhatsApp button */}
            <button
              onClick={handleWhatsAppClick}
              className="sm:hidden p-2 rounded-full bg-[#C5A059] text-[#121110] hover:bg-[#DFBA73]"
              aria-label="Enquire on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {isQuickViewOpen && (
        <ProductQuickViewModal
          product={product}
          isOpen={isQuickViewOpen}
          onClose={() => setIsQuickViewOpen(false)}
        />
      )}
    </>
  );
}
