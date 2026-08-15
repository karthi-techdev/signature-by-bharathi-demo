"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, ChevronRight, Play, Pause } from "lucide-react";
import { BRAND } from "@/lib/constants";

export function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const heroSlides = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1800&auto=format&fit=crop",
      tagline: "HAUTE COUTURE • CHENNAI ATELIER",
      title: "Where Tradition Meets Contemporary Luxury",
      subtitle:
        "Handcrafted Designer Sarees, Ethereal Organza Dreams & Bespoke Bridal Heirlooms.",
      ctaPrimaryText: "Explore Collection",
      ctaPrimaryLink: "/collections",
      ctaSecondaryText: "Bespoke Bridal Appointment",
      ctaSecondaryLink: "/bridal-consultation",
      badge: "Celebrity Featured & Worldwide Shipping",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1800&auto=format&fit=crop",
      tagline: "SACRED BRIDAL TROUSSEAU",
      title: "Heirloom Gold Tissue & Regal Zardozi",
      subtitle:
        "Over 150 hours of master artisan needlecraft poured into every bridal silhouette.",
      ctaPrimaryText: "View Bridal Couture",
      ctaPrimaryLink: "/collections/bridal-couture",
      ctaSecondaryText: "Customize Your Saree",
      ctaSecondaryLink: "/bridal-consultation",
      badge: "Pure Zari & Authentic Handloom Blends",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1594750854462-817e7381f215?q=80&w=1800&auto=format&fit=crop",
      tagline: "RED CARPET GLAMOUR",
      title: "Styled for Cinema Icons & Modern Queens",
      subtitle:
        "As seen on leading South Indian actresses for award galas and high-fashion editorial shoots.",
      ctaPrimaryText: "Shop Celebrity Closet",
      ctaPrimaryLink: "/celebrity-closet",
      ctaSecondaryText: "View Lookbook",
      ctaSecondaryLink: "/lookbook",
      badge: "Worn by Pragya Nagra & Abarnathi",
    },
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, heroSlides.length]);

  return (
    <section className="relative h-screen min-h-[680px] max-h-[1050px] w-full overflow-hidden bg-[#121110]">
      {/* Background Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            currentSlide === index ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={index === 0}
            className="object-cover object-center brightness-[0.62] contrast-[1.08] transition-transform duration-[7000ms] ease-out"
          />
        </div>
      ))}

      {/* Luxury Vignette & Gold Atmospheric Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#121110] via-transparent to-[#121110]/80 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#121110]/85 via-[#121110]/40 to-transparent pointer-events-none" />

      {/* Floating Gold Sparkle Accent */}
      <div className="absolute top-1/3 right-12 w-96 h-96 bg-[#DFBA73]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center pt-20 pb-16">
        <div className="max-w-2xl space-y-6 text-[#FDFBF7]">
          {/* Subtle Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171513]/85 backdrop-blur-md border border-[#C5A059]/40 text-[#DFBA73] text-[11px] uppercase tracking-[0.25em] font-medium shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-700">
            <Sparkles className="w-3.5 h-3.5 text-[#DFBA73]" />
            <span>{heroSlides[currentSlide].tagline}</span>
          </div>

          {/* Luxury Serif Title */}
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] tracking-tight text-[#FAF8F5] drop-shadow-md">
            {heroSlides[currentSlide].title}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-lg text-[#E8E2D9] font-light leading-relaxed max-w-xl font-sans drop-shadow-sm">
            {heroSlides[currentSlide].subtitle}
          </p>

          {/* Trust points */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#DFBA73] pt-1">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#DFBA73]" />
              {heroSlides[currentSlide].badge}
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <Link
              href={heroSlides[currentSlide].ctaPrimaryLink}
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#DFBA73] via-[#C5A059] to-[#A8833E] text-[#121110] font-semibold text-xs uppercase tracking-[0.16em] hover:shadow-xl hover:shadow-[#C5A059]/35 hover:scale-105 active:scale-95 transition-all text-center flex items-center justify-center gap-2"
            >
              <span>{heroSlides[currentSlide].ctaPrimaryText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href={heroSlides[currentSlide].ctaSecondaryLink}
              className="px-7 py-3.5 rounded-full bg-[#171513]/80 backdrop-blur-md border border-[#C5A059]/50 text-[#FDFBF7] hover:text-[#DFBA73] hover:border-[#DFBA73] hover:bg-[#1E1B18] font-medium text-xs uppercase tracking-[0.16em] transition-all text-center flex items-center justify-center gap-2"
            >
              <span>{heroSlides[currentSlide].ctaSecondaryText}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Slide Navigation Controls at Bottom */}
      <div className="absolute bottom-8 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between z-20">
        {/* Slide Indicators */}
        <div className="flex items-center space-x-3">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                currentSlide === idx
                  ? "w-10 bg-[#DFBA73] shadow-md shadow-[#C5A059]/40"
                  : "w-3 bg-[#FAF8F5]/30 hover:bg-[#FAF8F5]/60"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Play / Pause Toggle & Slide Count */}
        <div className="flex items-center space-x-4 text-xs text-[#DFBA73]">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="p-2 rounded-full bg-[#171513]/60 backdrop-blur-md border border-[#C5A059]/30 hover:bg-[#201D19] transition-colors"
            aria-label={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
          >
            {isAutoPlaying ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
          </button>
          <span className="font-serif tracking-widest text-[#FAF8F5]">
            0{currentSlide + 1} / 0{heroSlides.length}
          </span>
        </div>
      </div>
    </section>
  );
}
