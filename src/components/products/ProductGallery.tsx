"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ZoomIn, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { ProductImage } from "@/types";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const activeImage = images[selectedIndex] || images[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="space-y-4">
      {/* Main Large Image Container */}
      <div
        className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden bg-[#1B1916] border border-[#C5A059]/30 shadow-2xl cursor-crosshair group"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
      >
        <Image
          src={activeImage.url}
          alt={activeImage.alt || productName}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover object-top transition-transform duration-200 ${
            isZoomed ? "scale-150" : "scale-100"
          }`}
          style={
            isZoomed
              ? {
                  transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
                }
              : undefined
          }
        />

        {/* Hover Zoom Hint */}
        <div className="absolute bottom-4 right-4 bg-[#121110]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#C5A059]/40 text-[#DFBA73] text-[11px] flex items-center gap-1.5 pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="w-3.5 h-3.5" />
          <span>Hover to inspect handwork</span>
        </div>

        {/* Navigation Arrows for Mobile/Tablet */}
        {images.length > 1 && (
          <div className="absolute inset-y-0 inset-x-2 flex items-center justify-between pointer-events-none">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="pointer-events-auto p-2.5 rounded-full bg-[#121110]/70 text-[#DFBA73] hover:bg-[#121110] border border-[#C5A059]/30 transition-all opacity-0 group-hover:opacity-100"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="pointer-events-auto p-2.5 rounded-full bg-[#121110]/70 text-[#DFBA73] hover:bg-[#121110] border border-[#C5A059]/30 transition-all opacity-0 group-hover:opacity-100"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Thumbnails Gallery Strip */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto p-1.5 scrollbar-none">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={`relative w-20 h-24 rounded-2xl overflow-hidden flex-shrink-0 border-2 transition-all duration-300 cursor-pointer ${
                selectedIndex === idx
                  ? "border-[#DFBA73] shadow-md shadow-[#C5A059]/30 ring-2 ring-[#DFBA73]/50"
                  : "border-transparent opacity-60 hover:opacity-100 hover:border-[#C5A059]/40"
              }`}
            >
              <Image
                src={img.url}
                alt={img.alt || `${productName} view ${idx + 1}`}
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
