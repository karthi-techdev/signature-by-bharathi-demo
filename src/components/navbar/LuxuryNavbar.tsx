"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Heart,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  PhoneCall,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { CurrencySelector } from "./CurrencySelector";
import { SearchModal } from "./SearchModal";
import { ThemeToggle } from "./ThemeToggle";
import { useWishlist } from "@/components/common/WishlistProvider";

export function LuxuryNavbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCollectionsHovered, setIsCollectionsHovered] = useState(false);
  const { totalCount } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
        {/* Top VIP Announcement Ribbon */}
        <div className="bg-[#F4EFEB] text-[#6B5A38] dark:bg-[#121110] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.2em] py-1.5 px-4 border-b border-[#C5A059]/25 flex items-center justify-between font-sans transition-colors duration-300">
          <div className="hidden md:flex items-center gap-4 text-[#8C733E] dark:text-[#C5A059]">
            <span className="flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
              Chennai Atelier & Global Shipping
            </span>
            <span className="text-[#C5A059]/40">•</span>
            <span>Worldwide DHL Insured Delivery</span>
          </div>

          <div className="mx-auto md:mx-0 text-center font-medium tracking-widest flex items-center gap-2">
            <span>Bespoke Bridal Couture & Handcrafted Sarees</span>
            <span className="hidden sm:inline-block text-[#B88E3E] dark:text-[#DFBA73]">•</span>
            <Link
              href="/bridal-consultation"
              className="hidden sm:inline underline underline-offset-4 text-[#B88E3E] dark:text-[#DFBA73] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF] transition-colors"
            >
              Book Virtual Consultation
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-[#8C733E] dark:text-[#DFBA73]">
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-[#1C1A17] dark:hover:text-[#FFFFFF] transition-colors"
            >
              <InstagramIcon className="w-3 h-3" />
              <span>@signature_by_bharathi</span>
            </a>
            <span className="text-[#C5A059]/40">•</span>
            <ThemeToggle />
            <span className="text-[#C5A059]/40">•</span>
            <CurrencySelector />
          </div>
        </div>

        {/* Main Luxury Navigation Bar */}
        <nav
          className={`transition-all duration-300 ${
            isScrolled
              ? "bg-[#FAF7F2]/95 dark:bg-[#171513]/95 backdrop-blur-md shadow-xl border-b border-[#C5A059]/25 py-3 text-[#1D1A16] dark:text-[#FDFBF7]"
              : "bg-[#FAF7F2]/80 dark:bg-[#141210]/90 backdrop-blur-sm border-b border-[#C5A059]/15 py-4 text-[#1D1A16] dark:text-[#FDFBF7]"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              {/* Left: Hamburger (mobile) + Desktop Primary Links */}
              <div className="flex items-center space-x-6">
                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="lg:hidden p-2 rounded-lg text-[#B88E3E] dark:text-[#DFBA73] hover:bg-[#EFE9DF] dark:hover:bg-[#25221E] transition-colors"
                  aria-label="Open Navigation Menu"
                >
                  <Menu className="w-6 h-6" />
                </button>

                <div className="hidden lg:flex items-center space-x-7 text-xs uppercase tracking-[0.18em] font-medium">
                  {/* Collections Dropdown */}
                  <div
                    className="relative py-2 group"
                    onMouseEnter={() => setIsCollectionsHovered(true)}
                    onMouseLeave={() => setIsCollectionsHovered(false)}
                  >
                    <Link
                      href="/collections"
                      className={`flex items-center gap-1 transition-colors hover:text-[#B88E3E] dark:hover:text-[#DFBA73] ${
                        pathname.startsWith("/collections")
                          ? "text-[#B88E3E] dark:text-[#DFBA73] font-semibold"
                          : "text-[#3D3831] dark:text-[#E8E2D9]"
                      }`}
                    >
                      <span>Collections</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isCollectionsHovered ? "rotate-180 text-[#B88E3E] dark:text-[#DFBA73]" : ""
                        }`}
                      />
                    </Link>

                    {/* Mega Dropdown Menu */}
                    {isCollectionsHovered && (
                      <div className="absolute top-full left-0 w-80 bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/35 rounded-2xl shadow-2xl p-4 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                        <div className="space-y-1">
                          {NAV_LINKS[1].submenu?.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className="block p-2.5 rounded-xl hover:bg-[#FAF7F2] dark:hover:bg-[#25221E] group/item transition-all"
                            >
                              <div className="text-xs font-serif font-medium text-[#1C1A17] dark:text-[#FAF8F5] group-hover/item:text-[#B88E3E] dark:group-hover/item:text-[#DFBA73] flex items-center justify-between">
                                <span>{sub.label}</span>
                                <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-[#B88E3E] dark:text-[#DFBA73]" />
                              </div>
                              <p className="text-[11px] text-[#6B6358] dark:text-[#9E988F] mt-0.5 font-sans normal-case tracking-normal">
                                {sub.desc}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <Link
                    href="/celebrity-closet"
                    className={`transition-colors hover:text-[#B88E3E] dark:hover:text-[#DFBA73] ${
                      pathname === "/celebrity-closet"
                        ? "text-[#B88E3E] dark:text-[#DFBA73] font-semibold"
                        : "text-[#3D3831] dark:text-[#E8E2D9]"
                    }`}
                  >
                    Celebrity Closet
                  </Link>

                  <Link
                    href="/bridal-consultation"
                    className={`transition-colors hover:text-[#B88E3E] dark:hover:text-[#DFBA73] ${
                      pathname === "/bridal-consultation"
                        ? "text-[#B88E3E] dark:text-[#DFBA73] font-semibold"
                        : "text-[#3D3831] dark:text-[#E8E2D9]"
                    }`}
                  >
                    Bespoke Bridal
                  </Link>

                  <Link
                    href="/lookbook"
                    className={`transition-colors hover:text-[#B88E3E] dark:hover:text-[#DFBA73] ${
                      pathname === "/lookbook"
                        ? "text-[#B88E3E] dark:text-[#DFBA73] font-semibold"
                        : "text-[#3D3831] dark:text-[#E8E2D9]"
                    }`}
                  >
                    Lookbook
                  </Link>
                </div>
              </div>

              {/* Center: Brand Luxury Logo */}
              <div className="text-center px-2">
                <Link href="/" className="inline-block group">
                  <span className="block font-serif text-xl sm:text-2xl lg:text-3xl tracking-[0.14em] font-medium text-[#1D1A16] dark:text-[#FAF8F5] group-hover:text-[#B88E3E] dark:group-hover:text-[#DFBA73] transition-colors uppercase">
                    Signature
                  </span>
                  <div className="flex items-center justify-center gap-2 mt-0.5">
                    <span className="h-[1px] w-4 bg-[#C5A059]/40" />
                    <span className="text-[9px] sm:text-[10px] tracking-[0.35em] text-[#B88E3E] dark:text-[#DFBA73] font-light uppercase font-sans">
                      By Bharathi
                    </span>
                    <span className="h-[1px] w-4 bg-[#C5A059]/40" />
                  </div>
                </Link>
              </div>

              {/* Right: Actions (Theme Toggle, Search, Wishlist, Currency, CTA) */}
              <div className="flex items-center space-x-2 sm:space-x-3">
                {/* Search Button */}
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 rounded-full text-[#3D3831] dark:text-[#E8E2D9] hover:text-[#B88E3E] dark:hover:text-[#DFBA73] hover:bg-[#EFE9DF] dark:hover:bg-[#25221E] transition-colors"
                  aria-label="Search Collections"
                >
                  <Search className="w-5 h-5" />
                </button>

                {/* Wishlist Link */}
                <Link
                  href="/wishlist"
                  className="relative p-2 rounded-full text-[#3D3831] dark:text-[#E8E2D9] hover:text-[#B88E3E] dark:hover:text-[#DFBA73] hover:bg-[#EFE9DF] dark:hover:bg-[#25221E] transition-colors"
                  aria-label="View Wishlist"
                >
                  <Heart className="w-5 h-5" />
                  {totalCount > 0 && (
                    <span className="absolute top-0 right-0 w-4 h-4 bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] text-[10px] font-bold rounded-full flex items-center justify-center shadow-md">
                      {totalCount}
                    </span>
                  )}
                </Link>

                {/* Mobile Theme Toggle & Currency */}
                <div className="lg:hidden flex items-center gap-1.5">
                  <ThemeToggle />
                  <CurrencySelector />
                </div>

                {/* Desktop Book Consultation Button */}
                <Link
                  href="/bridal-consultation"
                  className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#DFBA73] via-[#C5A059] to-[#A8833E] text-[#121110] text-xs font-semibold uppercase tracking-wider hover:shadow-lg hover:shadow-[#C5A059]/30 transition-all active:scale-95"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Consultation</span>
                </Link>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Mobile Slide-Out Couture Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-[85%] max-w-sm bg-[#FAF7F2] dark:bg-[#171513] text-[#1D1A16] dark:text-[#FDFBF7] border-r border-[#C5A059]/30 shadow-2xl p-6 overflow-y-auto flex flex-col justify-between animate-in slide-in-from-left duration-300">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-[#C5A059]/25">
                <div>
                  <h2 className="font-serif text-lg tracking-widest text-[#1D1A16] dark:text-[#FAF8F5] uppercase">
                    Signature
                  </h2>
                  <p className="text-[10px] tracking-[0.25em] text-[#B88E3E] dark:text-[#DFBA73] uppercase">
                    By Bharathi
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-full text-[#B88E3E] dark:text-[#DFBA73] hover:bg-[#EFE9DF] dark:hover:bg-[#25221E]"
                    aria-label="Close Navigation"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="py-6 space-y-4">
                <Link
                  href="/"
                  className={`block text-sm uppercase tracking-widest font-serif transition-colors ${
                    pathname === "/" ? "text-[#B88E3E] dark:text-[#DFBA73]" : "text-[#3D3831] dark:text-[#E8E2D9] hover:text-[#B88E3E] dark:hover:text-[#DFBA73]"
                  }`}
                >
                  Home
                </Link>

                <div className="space-y-2.5 pt-2">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C8478] dark:text-[#A69E92] font-semibold">
                    Collections
                  </p>
                  <div className="pl-3 space-y-2 border-l border-[#C5A059]/30">
                    {NAV_LINKS[1].submenu?.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block text-xs text-[#3D3831] dark:text-[#E8E2D9] hover:text-[#B88E3E] dark:hover:text-[#DFBA73] py-1 transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="/celebrity-closet"
                  className="block text-sm uppercase tracking-widest font-serif text-[#3D3831] dark:text-[#E8E2D9] hover:text-[#B88E3E] dark:hover:text-[#DFBA73] pt-2 transition-colors"
                >
                  Celebrity Closet
                </Link>

                <Link
                  href="/bridal-consultation"
                  className="block text-sm uppercase tracking-widest font-serif text-[#3D3831] dark:text-[#E8E2D9] hover:text-[#B88E3E] dark:hover:text-[#DFBA73] transition-colors"
                >
                  Bespoke Bridal Appointment
                </Link>

                <Link
                  href="/lookbook"
                  className="block text-sm uppercase tracking-widest font-serif text-[#3D3831] dark:text-[#E8E2D9] hover:text-[#B88E3E] dark:hover:text-[#DFBA73] transition-colors"
                >
                  Editorial Lookbook
                </Link>

                <Link
                  href="/about"
                  className="block text-sm uppercase tracking-widest font-serif text-[#3D3831] dark:text-[#E8E2D9] hover:text-[#B88E3E] dark:hover:text-[#DFBA73] transition-colors"
                >
                  Our Story & Artisans
                </Link>

                <Link
                  href="/contact"
                  className="block text-sm uppercase tracking-widest font-serif text-[#3D3831] dark:text-[#E8E2D9] hover:text-[#B88E3E] dark:hover:text-[#DFBA73] transition-colors"
                >
                  Chennai Atelier & Contact
                </Link>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-[#C5A059]/25 space-y-3">
              <Link
                href="/bridal-consultation"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] font-semibold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Bridal Consultation</span>
              </Link>

              <a
                href={`tel:${BRAND.phoneDisplay}`}
                className="w-full py-2.5 rounded-xl border border-[#C5A059]/40 text-[#B88E3E] dark:text-[#DFBA73] hover:bg-[#C5A059]/10 text-xs font-medium text-center flex items-center justify-center gap-2 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call Atelier: {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
