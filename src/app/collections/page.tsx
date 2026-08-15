"use client";

import React, { useState, useMemo } from "react";
import {
  Sparkles,
  Filter,
  SlidersHorizontal,
  Search,
  Grid3X3,
  LayoutGrid,
  ChevronDown,
  X,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { LuxuryDropdown } from "@/components/ui/LuxuryDropdown";
import { SareeFabric, OccasionType } from "@/types";

export default function CollectionsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedFabric, setSelectedFabric] = useState<string>("all");
  const [selectedOccasion, setSelectedOccasion] = useState<string>("all");
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [gridCols, setGridCols] = useState<2 | 3>(3);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const categories = [
    { id: "all", label: "All Collections" },
    { id: "bridal-couture", label: "Bridal Couture" },
    { id: "organza-sarees", label: "Organza Sarees" },
    { id: "tissue-sarees", label: "Metallic Tissue" },
    { id: "reception-wear", label: "Reception Wear" },
    { id: "custom-blouses", label: "Custom Blouses" },
  ];

  const fabrics: (SareeFabric | "all")[] = [
    "all",
    "Organza",
    "Tissue",
    "Georgette",
    "Pure Chiffon",
    "Raw Silk",
  ];

  const occasions: (OccasionType | "all")[] = [
    "all",
    "Bridal Couture",
    "Reception Wear",
    "Sangeet & Cocktail",
    "Festive & Puja",
    "Celebrity Red Carpet",
  ];

  const colors = [
    "all",
    "Gold/Champagne",
    "Ivory/Pastel",
    "Blush/Pink",
    "Sage/Green",
    "Ruby/Red",
    "Navy/Blue",
    "Lavender/Purple",
  ];

  // Filtering & Sorting Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category filter
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }
      // Fabric filter
      if (selectedFabric !== "all" && product.fabric !== selectedFabric) {
        return false;
      }
      // Occasion filter
      if (
        selectedOccasion !== "all" &&
        !product.occasions.includes(selectedOccasion as OccasionType)
      ) {
        return false;
      }
      // Color filter
      if (selectedColor !== "all" && product.colorFamily !== selectedColor) {
        return false;
      }
      // Search query
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matches =
          product.name.toLowerCase().includes(q) ||
          product.subtitle.toLowerCase().includes(q) ||
          product.fabric.toLowerCase().includes(q) ||
          product.crafts.some((c) => c.toLowerCase().includes(q)) ||
          product.colorName.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.priceINR - b.priceINR;
      if (sortBy === "price-desc") return b.priceINR - a.priceINR;
      if (sortBy === "newest") return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [selectedCategory, selectedFabric, selectedOccasion, selectedColor, searchQuery, sortBy]);

  const activeFiltersCount = [
    selectedCategory !== "all",
    selectedFabric !== "all",
    selectedOccasion !== "all",
    selectedColor !== "all",
    searchQuery.trim().length > 0,
  ].filter(Boolean).length;

  const handleResetFilters = () => {
    setSelectedCategory("all");
    setSelectedFabric("all");
    setSelectedOccasion("all");
    setSelectedColor("all");
    setSearchQuery("");
    setSortBy("featured");
  };

  return (
    <div className="pt-36 sm:pt-40 lg:pt-44 pb-24 bg-[var(--bg-page)] text-[var(--text-primary)] min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#1A1816] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>The Signature Catalog</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
            Handcrafted Saree Collections
          </h1>

          <div className="luxury-divider max-w-xs mx-auto text-[#B88E3E] dark:text-[#DFBA73]">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
          </div>

          <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096] leading-relaxed font-sans">
            Explore our curated repertoire of translucent organzas, royal beaten pitta chiffons, heirloom bridal tissues, and made-to-measure couture blouses.
          </p>
        </div>

        {/* Category Pill Navigation */}
        <div className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3 overflow-x-auto sm:overflow-visible py-3 px-1 scrollbar-none mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-serif tracking-wider uppercase flex-shrink-0 transition-all duration-300 cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] font-semibold shadow-md shadow-[#C5A059]/30 ring-2 ring-[#DFBA73]/50"
                  : "bg-[#FFFFFF] dark:bg-[#1B1916] border border-[#C5A059]/30 text-[#6B6358] dark:text-[#D4CFCA] hover:border-[#DFBA73] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF] shadow-xs"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search & Filter Toolbar */}
        <div className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/30 shadow-md mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left: Search input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#8C733E] dark:text-[#DFBA73] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fabric, style, craft..."
              className="w-full bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/30 text-xs text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#8A8378] pl-10 pr-4 py-2.5 rounded-xl focus:outline-none focus:border-[#DFBA73]"
            />
          </div>

          {/* Center: Active Filters Count & Reset */}
          <div className="flex items-center gap-3">
            {activeFiltersCount > 0 && (
              <button
                onClick={handleResetFilters}
                className="text-xs text-[#8C733E] dark:text-[#DFBA73] hover:underline flex items-center gap-1 font-medium"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset Filters ({activeFiltersCount})</span>
              </button>
            )}
            <span className="text-xs text-[#6B6358] dark:text-[#A6A096]">
              Showing <strong className="text-[#8C733E] dark:text-[#DFBA73]">{filteredProducts.length}</strong> creations
            </span>
          </div>

          {/* Right: Sort & Grid controls */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            {/* Custom Luxury Sort Dropdown */}
            <div className="w-48">
              <LuxuryDropdown
                options={[
                  { value: "featured", label: "Featured Curations", sublabel: "Signature Picks" },
                  { value: "price-asc", label: "Price: Low to High", sublabel: "Accessible First" },
                  { value: "price-desc", label: "Price: High to Low", sublabel: "Haute First" },
                  { value: "newest", label: "New Arrivals", sublabel: "Latest Ateliers" },
                ]}
                value={sortBy}
                onChange={setSortBy}
                size="sm"
                align="right"
              />
            </div>

            {/* Mobile Filter Drawer Button */}
            <button
              onClick={() => setIsFilterDrawerOpen(true)}
              className="lg:hidden flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#EFE9DF] dark:bg-[#201D19] border border-[#C5A059]/35 text-xs text-[#8C733E] dark:text-[#DFBA73]"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {/* Grid Toggle (Desktop) */}
            <div className="hidden lg:flex items-center bg-[#FAF7F2] dark:bg-[#121110] p-1 rounded-xl border border-[#C5A059]/30">
              <button
                onClick={() => setGridCols(2)}
                className={`p-1.5 rounded-lg transition-colors ${
                  gridCols === 2 ? "bg-[#C5A059] text-[#121110]" : "text-[#6B6358] dark:text-[#A6A096]"
                }`}
                aria-label="2 column layout"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridCols(3)}
                className={`p-1.5 rounded-lg transition-colors ${
                  gridCols === 3 ? "bg-[#C5A059] text-[#121110]" : "text-[#6B6358] dark:text-[#A6A096]"
                }`}
                aria-label="3 column layout"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Layout: Sidebar Filters + Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-1 space-y-6">
            {/* Fabric Filter */}
            <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/25 shadow-sm space-y-3">
              <h3 className="font-serif text-sm tracking-wider uppercase text-[#8C733E] dark:text-[#DFBA73] border-b border-[#C5A059]/20 pb-2">
                Fabric Type
              </h3>
              <div className="space-y-1.5">
                {fabrics.map((fab) => (
                  <button
                    key={fab}
                    onClick={() => setSelectedFabric(fab)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                      selectedFabric === fab
                        ? "bg-[#C5A059]/20 text-[#8C733E] dark:text-[#DFBA73] font-semibold"
                        : "text-[#544D42] dark:text-[#D4CFCA] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF]"
                    }`}
                  >
                    <span>{fab === "all" ? "All Fabrics" : fab}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion Filter */}
            <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/25 shadow-sm space-y-3">
              <h3 className="font-serif text-sm tracking-wider uppercase text-[#8C733E] dark:text-[#DFBA73] border-b border-[#C5A059]/20 pb-2">
                Occasion
              </h3>
              <div className="space-y-1.5">
                {occasions.map((occ) => (
                  <button
                    key={occ}
                    onClick={() => setSelectedOccasion(occ)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                      selectedOccasion === occ
                        ? "bg-[#C5A059]/20 text-[#8C733E] dark:text-[#DFBA73] font-semibold"
                        : "text-[#544D42] dark:text-[#D4CFCA] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF]"
                    }`}
                  >
                    <span>{occ === "all" ? "All Occasions" : occ}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Family Filter */}
            <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/25 shadow-sm space-y-3">
              <h3 className="font-serif text-sm tracking-wider uppercase text-[#8C733E] dark:text-[#DFBA73] border-b border-[#C5A059]/20 pb-2">
                Color Palette
              </h3>
              <div className="space-y-1.5">
                {colors.map((col) => (
                  <button
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                      selectedColor === col
                        ? "bg-[#C5A059]/20 text-[#8C733E] dark:text-[#DFBA73] font-semibold"
                        : "text-[#544D42] dark:text-[#D4CFCA] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF]"
                    }`}
                  >
                    <span>{col === "all" ? "All Colors" : col}</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div
                className={`grid gap-6 sm:gap-8 ${
                  gridCols === 2
                    ? "grid-cols-1 sm:grid-cols-2"
                    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-[#FFFFFF] dark:bg-[#171513] rounded-3xl border border-[#C5A059]/20 p-8 space-y-4 shadow-md">
                <Sparkles className="w-8 h-8 text-[#8C733E] dark:text-[#DFBA73] mx-auto" />
                <h3 className="font-serif text-2xl text-[#1C1A17] dark:text-[#FAF8F5]">
                  No matching sarees found
                </h3>
                <p className="text-xs text-[#6B6358] dark:text-[#A6A096] max-w-md mx-auto">
                  We frequently craft one-of-a-kind custom colorways. Connect with our atelier on WhatsApp to commission your dream drape.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 rounded-full bg-[#C5A059] text-[#121110] text-xs font-semibold uppercase tracking-wider shadow-md"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsFilterDrawerOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-[85%] max-w-md bg-[#FAF7F2] dark:bg-[#171513] border-l border-[#C5A059]/30 p-6 overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#C5A059]/20">
              <h3 className="font-serif text-lg text-[#1C1A17] dark:text-[#FAF8F5]">Filter Sarees</h3>
              <button
                onClick={() => setIsFilterDrawerOpen(false)}
                className="p-1.5 rounded-full text-[#8C733E] dark:text-[#DFBA73]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Fabric Filter */}
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                Fabric
              </p>
              <div className="grid grid-cols-2 gap-2">
                {fabrics.map((fab) => (
                  <button
                    key={fab}
                    onClick={() => setSelectedFabric(fab)}
                    className={`p-2 rounded-xl text-xs border text-left ${
                      selectedFabric === fab
                        ? "bg-[#C5A059]/30 border-[#DFBA73] text-[#1C1A17] dark:text-[#FAF8F5] font-semibold"
                        : "bg-[#FFFFFF] dark:bg-[#201D19] border-[#C5A059]/20 text-[#6B6358] dark:text-[#A6A096]"
                    }`}
                  >
                    {fab === "all" ? "All Fabrics" : fab}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Occasion Filter */}
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] font-semibold">
                Occasion
              </p>
              <div className="grid grid-cols-2 gap-2">
                {occasions.map((occ) => (
                  <button
                    key={occ}
                    onClick={() => setSelectedOccasion(occ)}
                    className={`p-2 rounded-xl text-xs border text-left ${
                      selectedOccasion === occ
                        ? "bg-[#C5A059]/30 border-[#DFBA73] text-[#1C1A17] dark:text-[#FAF8F5] font-semibold"
                        : "bg-[#FFFFFF] dark:bg-[#201D19] border-[#C5A059]/20 text-[#6B6358] dark:text-[#A6A096]"
                    }`}
                  >
                    {occ === "all" ? "All" : occ.split("&")[0]}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setIsFilterDrawerOpen(false)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] font-semibold text-xs uppercase tracking-wider"
            >
              Show {filteredProducts.length} Creations
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
