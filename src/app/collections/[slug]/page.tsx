import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

interface CollectionSlugPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: CollectionSlugPageProps) {
  const { slug } = await params;
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  if (!collection) {
    return {
      title: "Collection | Signature by Bharathi",
    };
  }
  return {
    title: `${collection.title} - Luxury Designer Sarees Chennai`,
    description: collection.description,
  };
}

export default async function CollectionDetailPage({
  params,
}: CollectionSlugPageProps) {
  const { slug } = await params;

  // Check matching collection or fabric alias
  let collection = COLLECTIONS.find((c) => c.slug === slug);

  // Fallback for fabric routes (e.g. organza-sarees, tissue-sarees, georgette-chiffon)
  if (!collection) {
    if (slug === "organza-sarees") {
      collection = {
        id: "organza-sarees",
        slug: "organza-sarees",
        title: "Organza Sarees",
        subtitle: "Ethereal Translucent Drapes with Aari Embroidery",
        tagline: "Weightless sheer silks designed for dreamy day and evening festivities.",
        description: "Our signature sheer organzas detailed with delicate tambour hook Aari work and hand-carved scalloped borders.",
        coverImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200",
        itemCount: PRODUCTS.filter((p) => p.fabric === "Organza").length,
        highlights: ["Featherweight 450g", "Scalloped Cutwork Edging", "Custom Color Dyes"],
      };
    } else if (slug === "tissue-sarees") {
      collection = {
        id: "tissue-sarees",
        slug: "tissue-sarees",
        title: "Tissue Sarees",
        subtitle: "Gilded Metallic Luster for Grand Receptions",
        tagline: "Heirloom gold and metallic silver tissues woven with royal zardozi work.",
        description: "Capturing ambient candlelight with a liquid gold patina, perfect for cocktail evenings and wedding receptions.",
        coverImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200",
        itemCount: PRODUCTS.filter((p) => p.fabric === "Tissue").length,
        highlights: ["High-Voltage Metallic Patina", "Heavy Zardozi Embellishment", "Fluid Liquid Drape"],
      };
    } else if (slug === "georgette-chiffon") {
      collection = {
        id: "georgette-chiffon",
        slug: "georgette-chiffon",
        title: "Georgette & Pure Chiffon Sarees",
        subtitle: "Fluid Silhouettes with Crystal & Pitta Accents",
        tagline: "Ultra-soft draping with subtle antique beaten gold embroidery.",
        description: "Pure 60g-80g georgette and chiffon drapes that contour gracefully with every step.",
        coverImage: "https://images.unsplash.com/photo-1594750854462-817e7381f215?q=80&w=1200",
        itemCount: PRODUCTS.filter((p) => p.fabric === "Georgette" || p.fabric === "Pure Chiffon").length,
        highlights: ["Body-Hugging Fluid Silhouette", "Swarovski Stardust", "All-Day Comfort"],
      };
    } else {
      notFound();
    }
  }

  // Filter relevant products
  const collectionProducts = PRODUCTS.filter((p) => {
    if (slug === "bridal-couture") return p.category === "bridal-couture" || p.occasions.includes("Bridal Couture");
    if (slug === "designer-sarees") return p.category === "designer-sarees";
    if (slug === "reception-wear") return p.category === "reception-wear" || p.occasions.includes("Reception Wear");
    if (slug === "festive-collection") return p.category === "festive-collection";
    if (slug === "celebrity-styles") return p.category === "celebrity-styles" || p.isCelebrityFavorite;
    if (slug === "custom-blouses") return p.category === "custom-blouses";
    if (slug === "organza-sarees") return p.fabric === "Organza";
    if (slug === "tissue-sarees") return p.fabric === "Tissue";
    if (slug === "georgette-chiffon") return p.fabric === "Georgette" || p.fabric === "Pure Chiffon";
    return true;
  });

  return (
    <div className="pb-24 bg-[var(--bg-page)] text-[var(--text-primary)] min-h-screen transition-colors duration-300">
      {/* Editorial Collection Hero Banner */}
      <div className="relative min-h-[520px] w-full overflow-hidden bg-[#171513] border-b border-[#C5A059]/30 pt-36 sm:pt-40 pb-12 flex flex-col justify-end">
        <Image
          src={collection.coverImage}
          alt={collection.title}
          fill
          priority
          className="object-cover object-center brightness-[0.5] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121110] via-transparent to-[#121110]/70" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl space-y-4">
            <Link
              href="/collections"
              className="inline-flex items-center gap-1.5 text-xs text-[#DFBA73] hover:underline uppercase tracking-wider mb-2 font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Collections</span>
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171513]/85 backdrop-blur-md border border-[#C5A059]/40 text-[#DFBA73] text-[10px] uppercase tracking-[0.25em] font-medium">
              <Sparkles className="w-3 h-3" />
              <span>{collectionProducts.length} Handcrafted Creations</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] leading-tight">
              {collection.title}
            </h1>

            <p className="text-xs sm:text-sm text-[#E8E2D9] font-light leading-relaxed font-sans">
              {collection.description}
            </p>

            {/* Highlights */}
            <div className="flex flex-wrap gap-2 pt-2">
              {collection.highlights.map((h, i) => (
                <span
                  key={i}
                  className="text-[11px] px-3 py-1 rounded-full bg-[#121110]/80 border border-[#C5A059]/30 text-[#DFBA73] flex items-center gap-1"
                >
                  <ShieldCheck className="w-3 h-3" />
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {collectionProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom Bridal Concierge Callout */}
        <div className="mt-20 p-8 sm:p-10 rounded-3xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/30 text-center max-w-3xl mx-auto space-y-4 shadow-xl">
          <Sparkles className="w-6 h-6 text-[#8C733E] dark:text-[#DFBA73] mx-auto" />
          <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A17] dark:text-[#FAF8F5]">
            Looking for Custom Colorways or Monograms?
          </h3>
          <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096] leading-relaxed max-w-xl mx-auto">
            Our master dyers and embroidery artisans in Chennai can customize any design in this collection to your exact bridal palette.
          </p>
          <div className="pt-2">
            <Link
              href="/bridal-consultation"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] text-xs font-semibold uppercase tracking-wider hover:shadow-xl hover:shadow-[#C5A059]/30 transition-all"
            >
              <span>Book Bespoke Color Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
