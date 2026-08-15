"use client";

import React, { useState, useEffect } from "react";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { COLLECTIONS } from "@/data/collections";
import { CELEBRITY_LOOKS } from "@/data/celebrities";
import { Product } from "@/types";
import { useCurrency } from "@/components/common/CurrencyProvider";
import Link from "next/link";
import Image from "next/image";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const { format } = useCurrency();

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

  const filteredProducts: Product[] = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.fabric.toLowerCase().includes(query.toLowerCase()) ||
          p.colorName.toLowerCase().includes(query.toLowerCase()) ||
          p.crafts.some((c) => c.toLowerCase().includes(query.toLowerCase())) ||
          p.occasions.some((o) => o.toLowerCase().includes(query.toLowerCase())) ||
          (p.celebrityWornBy &&
            p.celebrityWornBy.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  const filteredCollections = query.trim()
    ? COLLECTIONS.filter(
        (c) =>
          c.title.toLowerCase().includes(query.toLowerCase()) ||
          c.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const filteredCelebrities = query.trim()
    ? CELEBRITY_LOOKS.filter(
        (c) =>
          c.celebrityName.toLowerCase().includes(query.toLowerCase()) ||
          c.outfitName.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const quickTags = [
    "Organza Sarees",
    "Bridal Couture",
    "Pragya Nagra",
    "Zardozi Work",
    "Tissue Saree",
    "Reception Wear",
    "Custom Blouses",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-3xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-[#1C1A17] dark:text-[#FDFBF7]">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-[#C5A059]/25 flex items-center gap-3 bg-[#FAF7F2] dark:bg-[#1F1C18]">
          <Search className="w-5 h-5 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by saree name, fabric (organza, tissue), embroidery, celebrity look..."
            className="w-full bg-transparent text-sm sm:text-base text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#7A7367] dark:placeholder-[#8A8378] focus:outline-none font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 rounded-full text-[#7A7367] dark:text-[#A6A096] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF]"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-3 py-1 text-xs text-[#8C733E] dark:text-[#DFBA73] uppercase tracking-wider border border-[#C5A059]/30 rounded-lg hover:bg-[#C5A059]/20"
          >
            Esc
          </button>
        </div>

        {/* Search Results Area */}
        <div className="p-6 overflow-y-auto space-y-6">
          {!query.trim() ? (
            <div>
              <p className="text-xs uppercase tracking-widest text-[#7A7367] dark:text-[#9E988F] mb-3 font-semibold">
                Popular Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {quickTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="text-xs px-3.5 py-1.5 rounded-full bg-[#FAF7F2] dark:bg-[#23201C] hover:bg-[#C5A059]/20 border border-[#C5A059]/30 text-[#4E483E] dark:text-[#E8E2D9] hover:text-[#8C733E] dark:hover:text-[#DFBA73] transition-colors flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3 h-3 text-[#8C733E] dark:text-[#DFBA73]" />
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Product Matches */}
              {filteredProducts.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                      Sarees & Couture ({filteredProducts.length})
                    </p>
                    <Link
                      href="/collections"
                      onClick={onClose}
                      className="text-xs text-[#8C733E] dark:text-[#DFBA73] hover:underline flex items-center gap-1 font-medium"
                    >
                      View all in Collections <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredProducts.slice(0, 4).map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.id}`}
                        onClick={onClose}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/20 hover:border-[#DFBA73] transition-all group"
                      >
                        <div className="relative w-16 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-[#F4EFEB] dark:bg-[#2C2722]">
                          <Image
                            src={product.images[0].url}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-[#8C733E] dark:text-[#DFBA73] font-medium tracking-wide">
                            {product.fabric} • {product.categoryLabel}
                          </p>
                          <h4 className="text-sm font-serif text-[#1C1A17] dark:text-[#FDFBF7] truncate group-hover:text-[#8C733E] dark:group-hover:text-[#DFBA73] transition-colors">
                            {product.name}
                          </h4>
                          <p className="text-xs text-[#4E483E] dark:text-[#E8E2D9] font-medium mt-1">
                            {format(product.priceINR)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Celebrity Matches */}
              {filteredCelebrities.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-semibold mb-3">
                    Celebrity Looks ({filteredCelebrities.length})
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredCelebrities.map((celeb) => (
                      <Link
                        key={celeb.id}
                        href="/celebrity-closet"
                        onClick={onClose}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/20 hover:border-[#DFBA73] transition-all group"
                      >
                        <div className="relative w-14 h-16 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={celeb.image}
                            alt={celeb.celebrityName}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-xs text-[#8C733E] dark:text-[#DFBA73]">{celeb.role}</p>
                          <h4 className="text-sm font-serif text-[#1C1A17] dark:text-[#FDFBF7]">
                            {celeb.celebrityName}
                          </h4>
                          <p className="text-xs text-[#6B6358] dark:text-[#A6A096] truncate">
                            {celeb.outfitName}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Collections Matches */}
              {filteredCollections.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-semibold mb-3">
                    Curated Collections
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {filteredCollections.map((col) => (
                      <Link
                        key={col.id}
                        href={`/collections/${col.slug}`}
                        onClick={onClose}
                        className="p-3 rounded-xl bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/20 hover:border-[#DFBA73] text-xs text-[#1C1A17] dark:text-[#FAF8F5] flex items-center justify-between"
                      >
                        <span className="font-serif text-sm">{col.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {filteredProducts.length === 0 &&
                filteredCelebrities.length === 0 &&
                filteredCollections.length === 0 && (
                  <div className="text-center py-10">
                    <p className="text-[#6B6358] dark:text-[#A6A096] text-sm">
                      No exact matches found for &ldquo;{query}&rdquo;.
                    </p>
                    <p className="text-xs text-[#8C733E] dark:text-[#DFBA73] mt-2">
                      Try searching &ldquo;Organza&rdquo;, &ldquo;Tissue&rdquo;, &ldquo;Bridal&rdquo;, or contact our WhatsApp concierge.
                    </p>
                  </div>
                )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
