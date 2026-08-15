"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export function SignatureSareeShowcase() {
  const [activeFabric, setActiveFabric] = useState<"All" | "Organza" | "Tissue" | "Georgette" | "Pure Chiffon">("All");

  const fabrics = ["All", "Organza", "Tissue", "Georgette", "Pure Chiffon"] as const;

  const filteredProducts = activeFabric === "All"
    ? PRODUCTS.slice(0, 6)
    : PRODUCTS.filter((p) => p.fabric === activeFabric);

  return (
    <section className="py-24 bg-[#FAF7F2] dark:bg-[#121110] text-[#1D1A16] dark:text-[#FDFBF7] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#1A1816] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
              <Sparkles className="w-3 h-3" />
              <span>Signature Drapes</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
              Signature Saree Collection
            </h2>

            <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096] font-sans">
              Handpicked creations renowned for weightless elegance, fluid drapes, and bespoke artisan handwork.
            </p>
          </div>

          {/* Fabric Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {fabrics.map((fabric) => (
              <button
                key={fabric}
                onClick={() => setActiveFabric(fabric)}
                className={`px-4 py-2 rounded-full text-xs font-serif tracking-wider uppercase transition-all ${
                  activeFabric === fabric
                    ? "bg-[#C5A059] text-[#121110] font-semibold shadow-md shadow-[#C5A059]/20"
                    : "bg-[#FFFFFF] dark:bg-[#1B1916] border border-[#C5A059]/30 text-[#6B6358] dark:text-[#D4CFCA] hover:border-[#DFBA73]"
                }`}
              >
                {fabric === "All" ? "All Sarees" : `${fabric} Sarees`}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={idx < 3}
            />
          ))}
        </div>

        {/* View All CTAs */}
        <div className="mt-14 text-center">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FFFFFF] dark:bg-[#1B1916] border border-[#C5A059]/40 text-[#8C733E] dark:text-[#DFBA73] hover:bg-[#C5A059] hover:text-[#121110] text-xs font-semibold uppercase tracking-[0.18em] transition-all group shadow-md"
          >
            <span>Explore All Saree Collections ({PRODUCTS.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
