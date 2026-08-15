"use client";

import React, { useState, use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Sparkles,
  Heart,
  MessageCircle,
  Clock,
  ShieldCheck,
  Globe,
  Ruler,
  Calendar,
  Truck,
  CheckCircle2,
  Share2,
  ArrowRight,
  Info,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductGallery } from "@/components/products/ProductGallery";
import { CustomBlouseSelector } from "@/components/products/CustomBlouseSelector";
import { SizeGuideModal } from "@/components/products/SizeGuideModal";
import { useCurrency } from "@/components/common/CurrencyProvider";
import { useWishlist } from "@/components/common/WishlistProvider";
import { getWhatsAppProductUrl } from "@/lib/utils";
import { ProductCard } from "@/components/products/ProductCard";

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const { format } = useCurrency();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [customizationSummary, setCustomizationSummary] = useState(
    "Standard 1-meter unstitched designer blouse piece with fall & pico included."
  );
  const [addedPriceINR, setAddedPriceINR] = useState(0);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const isFavorited = isInWishlist(product.id);
  const totalPriceINR = product.priceINR + addedPriceINR;

  const handleCustomizationChange = (summary: string, added: number) => {
    setCustomizationSummary(summary);
    setAddedPriceINR(added);
  };

  const handleWhatsAppEnquiry = () => {
    const url = getWhatsAppProductUrl(product, customizationSummary);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Look at this handcrafted ${product.name} from Signature by Bharathi!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // Related products from same category or fabric
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.fabric === product.fabric)
  ).slice(0, 3);

  return (
    <div className="pt-36 sm:pt-40 lg:pt-44 pb-24 bg-[var(--bg-page)] text-[var(--text-primary)] min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs text-[#7A7367] dark:text-[#9E988F] uppercase tracking-wider mb-8 font-medium">
          <Link href="/" className="hover:text-[#8C733E] dark:hover:text-[#DFBA73] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-[#8C733E] dark:hover:text-[#DFBA73] transition-colors">
            Collections
          </Link>
          <span>/</span>
          <Link
            href={`/collections/${product.category}`}
            className="hover:text-[#8C733E] dark:hover:text-[#DFBA73] transition-colors"
          >
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-[#8C733E] dark:text-[#DFBA73] truncate font-semibold">{product.name}</span>
        </nav>

        {/* Main Product Layout: Gallery + Specs & Concierge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Zoomable Image Gallery (7 cols) */}
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} productName={product.name} />

            {/* Artisan Story Accordion */}
            <div className="mt-8 p-6 rounded-3xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/25 shadow-md space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                <Sparkles className="w-4 h-4 text-[#8C733E] dark:text-[#DFBA73]" />
                <span>The Story of This Drape</span>
              </div>
              <h3 className="font-serif text-xl text-[#1C1A17] dark:text-[#FAF8F5]">
                {product.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#544D42] dark:text-[#D4CFCA] leading-relaxed font-sans font-light">
                {product.story}
              </p>
            </div>
          </div>

          {/* Right Column: Details, Customizer, Actions (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Header / Titles */}
            <div className="space-y-2 pb-4 border-b border-[#C5A059]/20">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                  {product.fabric} • {product.categoryLabel}
                </span>
                <span className="text-[11px] text-[#7A7367] dark:text-[#8A8378] font-mono">
                  SKU: {product.sku}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] dark:text-[#FAF8F5] leading-tight">
                {product.name}
              </h1>

              <p className="text-xs sm:text-sm text-[#8C733E] dark:text-[#DFBA73] font-serif italic font-medium">
                {product.subtitle}
              </p>

              {product.celebrityWornBy && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#1A1816] border border-[#C5A059]/50 text-[#8C733E] dark:text-[#DFBA73] text-xs font-medium mt-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Celebrity Pick: {product.celebrityWornBy}</span>
                </div>
              )}
            </div>

            {/* Price Display */}
            <div className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/30 shadow-sm flex items-baseline justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#7A7367] dark:text-[#9E988F] block">
                  Total Custom Investment
                </span>
                <div className="flex items-baseline gap-3 mt-0.5">
                  <span className="font-serif text-3xl font-bold text-[#1C1A17] dark:text-[#FAF8F5]">
                    {format(totalPriceINR)}
                  </span>
                  {product.originalPriceINR && (
                    <span className="text-sm text-[#8C8478] dark:text-[#7A746D] line-through">
                      {format(product.originalPriceINR + addedPriceINR)}
                    </span>
                  )}
                </div>
              </div>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-500/30">
                Taxes & Fall Included
              </span>
            </div>

            {/* Description */}
            <p className="text-xs text-[#544D42] dark:text-[#D4CFCA] leading-relaxed font-sans font-light">
              {product.description}
            </p>

            {/* Key Specifications Grid */}
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/20 shadow-xs">
                <p className="text-[10px] uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                  Primary Craft
                </p>
                <p className="font-serif text-sm text-[#1C1A17] dark:text-[#FAF8F5] mt-0.5 truncate">
                  {product.crafts[0]}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/20 shadow-xs">
                <p className="text-[10px] uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                  Artisan Investment
                </p>
                <p className="font-serif text-sm text-[#1C1A17] dark:text-[#FAF8F5] mt-0.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73]" />
                  {product.craftDetails.artisanHours} Dedicated Hours
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/20 shadow-xs">
                <p className="text-[10px] uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                  Border Detailing
                </p>
                <p className="font-serif text-xs text-[#1C1A17] dark:text-[#FAF8F5] mt-0.5 line-clamp-1">
                  {product.craftDetails.borderStyle}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/20 shadow-xs">
                <p className="text-[10px] uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                  Dispatch Timeline
                </p>
                <p className="font-serif text-xs text-[#1C1A17] dark:text-[#FAF8F5] mt-0.5 line-clamp-1">
                  {product.readyToShip ? "Ready in 48 Hours" : "10-14 Days Crafting"}
                </p>
              </div>
            </div>

            {/* Custom Blouse & Saree Customizer */}
            <CustomBlouseSelector
              onCustomizationChange={handleCustomizationChange}
            />

            {/* Size Guide Trigger */}
            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(true)}
                className="text-[#8C733E] dark:text-[#DFBA73] hover:underline flex items-center gap-1.5 font-medium"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>View Saree & Blouse Sizing Standards</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="text-[#7A7367] dark:text-[#A6A096] hover:text-[#8C733E] dark:hover:text-[#DFBA73] flex items-center gap-1 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedLink ? "Link Copied!" : "Share Saree"}</span>
              </button>
            </div>

            {/* Main Action CTAs */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleWhatsAppEnquiry}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#DFBA73] via-[#C5A059] to-[#A8833E] text-[#121110] font-semibold text-xs sm:text-sm uppercase tracking-[0.16em] hover:shadow-2xl hover:shadow-[#C5A059]/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2.5 shadow-lg"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Enquire & Order on WhatsApp</span>
              </button>

              <div className="flex gap-3">
                <Link
                  href="/bridal-consultation"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/40 text-[#8C733E] dark:text-[#DFBA73] hover:bg-[#FAF7F2] dark:hover:bg-[#201D19] text-xs font-semibold uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Styling Consultation</span>
                </Link>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3 rounded-xl border transition-all ${
                    isFavorited
                      ? "bg-[#6E1B26] text-white border-[#6E1B26] shadow-md"
                      : "bg-[#FFFFFF] dark:bg-[#171513] border-[#C5A059]/40 text-[#8C733E] dark:text-[#DFBA73] hover:bg-[#FAF7F2] dark:hover:bg-[#201D19]"
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isFavorited ? "fill-current" : ""}`} />
                </button>
              </div>
            </div>

            {/* Worldwide Shipping Guarantee Accordion */}
            <div className="p-4 rounded-2xl bg-[#FFFFFF]/80 dark:bg-[#171513]/70 border border-[#C5A059]/20 space-y-2.5 text-xs text-[#544D42] dark:text-[#A6A096] shadow-xs">
              <div className="flex items-center gap-2 text-[#8C733E] dark:text-[#DFBA73] font-semibold uppercase tracking-wider text-[11px]">
                <Truck className="w-4 h-4" />
                <span>Worldwide Delivery & Heritage Guarantee</span>
              </div>
              <ul className="space-y-1.5 pl-5 list-disc font-light">
                <li>Domestic delivery across India via BlueDart in 3-5 business days.</li>
                <li>International DHL express delivery to USA, UK, SG, UAE, CAN in 7-10 business days.</li>
                <li>Includes unstitched pure silk blouse piece + pre-stitched satin fall & picot.</li>
                <li>Custom color dyeing & monogram embroidery available upon WhatsApp request.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Complete the Look / Related Creations */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 pt-16 border-t border-[#C5A059]/25 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                  Complete Your Trousseau
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1A17] dark:text-[#FAF8F5] mt-1">
                  You May Also Admire
                </h2>
              </div>
              <Link
                href="/collections"
                className="text-xs text-[#8C733E] dark:text-[#DFBA73] hover:underline flex items-center gap-1 font-semibold"
              >
                <span>View Full Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sizing Standards Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />
    </div>
  );
}
