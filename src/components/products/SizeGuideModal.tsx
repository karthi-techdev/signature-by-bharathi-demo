"use client";

import React, { useState } from "react";
import { X, Ruler, Sparkles, CheckCircle2 } from "lucide-react";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<"inches" | "cm">("inches");

  if (!isOpen) return null;

  const blouseSizes = [
    { size: "XS (32)", bustIn: "32-33", waistIn: "26-27", bustCm: "81-84", waistCm: "66-69" },
    { size: "S (34)", bustIn: "34-35", waistIn: "28-29", bustCm: "86-89", waistCm: "71-74" },
    { size: "M (36)", bustIn: "36-37", waistIn: "30-31", bustCm: "91-94", waistCm: "76-79" },
    { size: "L (38)", bustIn: "38-39", waistIn: "32-33", bustCm: "96-99", waistCm: "81-84" },
    { size: "XL (40)", bustIn: "40-41", waistIn: "34-35", bustCm: "101-104", waistCm: "86-89" },
    { size: "2XL (42)", bustIn: "42-43", waistIn: "36-37", bustCm: "106-109", waistCm: "91-94" },
    { size: "Bespoke Made-to-Measure", bustIn: "Custom", waistIn: "Custom", bustCm: "Custom", waistCm: "Custom" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/40 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 text-[#1C1A17] dark:text-[#FDFBF7] max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#8C733E] dark:text-[#DFBA73] hover:bg-[#FAF7F2] dark:hover:bg-[#25221E] transition-colors"
          aria-label="Close size guide"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-[#8C733E] dark:text-[#DFBA73] text-xs uppercase tracking-widest font-semibold mb-1">
          <Ruler className="w-4 h-4" />
          <span>Atelier Measurement Guide</span>
        </div>

        <h2 className="font-serif text-2xl text-[#1C1A17] dark:text-[#FAF8F5]">
          Saree & Blouse Sizing Standards
        </h2>
        <p className="text-xs text-[#6B6358] dark:text-[#9E988F] mt-1 font-sans">
          Every Signature by Bharathi piece is tailored for graceful silhouette and zero-drag movement.
        </p>

        {/* Saree Standard Specs */}
        <div className="mt-6 p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#201D19] border border-[#C5A059]/25 space-y-2">
          <h3 className="font-serif text-sm text-[#8C733E] dark:text-[#DFBA73] font-semibold">
            Standard Saree Dimensions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#4E483E] dark:text-[#E8E2D9] pt-1">
            <div>
              <p className="text-[#7A7367] dark:text-[#A6A096] text-[11px]">Saree Length</p>
              <p className="font-semibold text-[#1C1A17] dark:text-[#FAF8F5]">5.5 Metres (6 Yards)</p>
            </div>
            <div>
              <p className="text-[#7A7367] dark:text-[#A6A096] text-[11px]">Blouse Fabric</p>
              <p className="font-semibold text-[#1C1A17] dark:text-[#FAF8F5]">1.0 – 1.2 Metres (Pure Silk)</p>
            </div>
            <div>
              <p className="text-[#7A7367] dark:text-[#A6A096] text-[11px]">Saree Width</p>
              <p className="font-semibold text-[#1C1A17] dark:text-[#FAF8F5]">44 – 45 Inches (Standard)</p>
            </div>
          </div>
        </div>

        {/* Unit Toggle */}
        <div className="flex items-center justify-between mt-6 mb-3">
          <h3 className="font-serif text-sm text-[#8C733E] dark:text-[#DFBA73] font-semibold">
            Blouse Sizing Chart
          </h3>
          <div className="flex bg-[#FAF7F2] dark:bg-[#201D19] p-1 rounded-xl border border-[#C5A059]/30 text-xs">
            <button
              onClick={() => setUnit("inches")}
              className={`px-3 py-1 rounded-lg transition-colors ${
                unit === "inches"
                  ? "bg-[#C5A059] text-[#121110] font-semibold"
                  : "text-[#6B6358] dark:text-[#A6A096] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF]"
              }`}
            >
              Inches
            </button>
            <button
              onClick={() => setUnit("cm")}
              className={`px-3 py-1 rounded-lg transition-colors ${
                unit === "cm"
                  ? "bg-[#C5A059] text-[#121110] font-semibold"
                  : "text-[#6B6358] dark:text-[#A6A096] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF]"
              }`}
            >
              Centimetres
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="border border-[#C5A059]/25 rounded-2xl overflow-hidden text-xs">
          <table className="w-full text-left">
            <thead className="bg-[#FAF7F2] dark:bg-[#201D19] text-[#8C733E] dark:text-[#DFBA73] border-b border-[#C5A059]/25">
              <tr>
                <th className="p-3 font-serif">Size</th>
                <th className="p-3">Bust ({unit === "inches" ? "in" : "cm"})</th>
                <th className="p-3">Waist ({unit === "inches" ? "in" : "cm"})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#C5A059]/15">
              {blouseSizes.map((row) => (
                <tr key={row.size} className="hover:bg-[#FAF7F2] dark:hover:bg-[#201D19]/60 transition-colors">
                  <td className="p-3 font-semibold text-[#1C1A17] dark:text-[#FAF8F5]">{row.size}</td>
                  <td className="p-3 text-[#544D42] dark:text-[#D4CFCA]">
                    {unit === "inches" ? row.bustIn : row.bustCm}
                  </td>
                  <td className="p-3 text-[#544D42] dark:text-[#D4CFCA]">
                    {unit === "inches" ? row.waistIn : row.waistCm}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Personalized Fitting Guarantee */}
        <div className="mt-6 p-4 rounded-2xl bg-[#FAF7F2] dark:bg-gradient-to-r dark:from-[#201D19] dark:to-[#2B251E] border border-[#C5A059]/35 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <p className="font-semibold text-[#8C733E] dark:text-[#DFBA73]">
              Complimentary Video Sizing & Fit Guarantee
            </p>
            <p className="text-[#6B6358] dark:text-[#A6A096] leading-relaxed">
              Every made-to-measure order includes an individual video call with our senior master cutter in Chennai to verify 12 anatomical measurements before needle touches fabric.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
