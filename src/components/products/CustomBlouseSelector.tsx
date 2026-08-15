"use client";

import React, { useState } from "react";
import { Scissors, Sparkles, Check, Info } from "lucide-react";

interface CustomBlouseSelectorProps {
  onCustomizationChange: (summary: string, addedPrice: number) => void;
}

export function CustomBlouseSelector({
  onCustomizationChange,
}: CustomBlouseSelectorProps) {
  const [stitchingOption, setStitchingOption] = useState<"unstitched" | "custom-blouse" | "pre-draped-saree">("unstitched");
  const [neckline, setNeckline] = useState("Sweetheart Royal");
  const [sleeve, setSleeve] = useState("Elbow Length with Heavy Aari Border");
  const [backDesign, setBackDesign] = useState("Deep V with Handcrafted Heavy Latkans");
  const [padding, setPadding] = useState(true);

  const handleUpdate = (
    opt = stitchingOption,
    neck = neckline,
    slv = sleeve,
    back = backDesign,
    pad = padding
  ) => {
    let addedPrice = 0;
    let summary = "";

    if (opt === "unstitched") {
      summary = "Standard 1-meter unstitched designer blouse piece with fall & pico included.";
      addedPrice = 0;
    } else if (opt === "custom-blouse") {
      addedPrice = 4500;
      summary = `Bespoke Tailored Blouse (+₹4,500): Neckline [${neck}], Sleeves [${slv}], Back [${back}], Padding [${pad ? "Yes" : "No"}]. Measurements to be shared via WhatsApp.`;
    } else if (opt === "pre-draped-saree") {
      addedPrice = 2500;
      summary = "Pre-Pleated Ready-to-Wear 1-Minute Saree (+₹2,500) with custom waist hooks.";
    }

    onCustomizationChange(summary, addedPrice);
  };

  return (
    <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#1B1916] border border-[#C5A059]/30 space-y-5 text-[#1C1A17] dark:text-[#FDFBF7] shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Scissors className="w-4 h-4 text-[#8C733E] dark:text-[#DFBA73]" />
          <h3 className="font-serif text-base text-[#1C1A17] dark:text-[#FAF8F5]">
            Atelier Stitching & Customization
          </h3>
        </div>
        <span className="text-[11px] text-[#8C733E] dark:text-[#DFBA73] uppercase tracking-wider font-semibold">
          Chennai Atelier
        </span>
      </div>

      {/* Stitching Options Radio */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => {
            setStitchingOption("unstitched");
            handleUpdate("unstitched");
          }}
          className={`p-3 rounded-xl text-left border transition-all text-xs flex flex-col justify-between ${
            stitchingOption === "unstitched"
              ? "bg-[#C5A059]/20 border-[#8C733E] dark:border-[#DFBA73] text-[#1C1A17] dark:text-[#FAF8F5]"
              : "bg-[#FAF7F2] dark:bg-[#141210] border-[#C5A059]/20 text-[#6B6358] dark:text-[#A6A096] hover:border-[#C5A059]/40"
          }`}
        >
          <div className="flex items-center justify-between w-full mb-1">
            <span className="font-semibold text-xs">Unstitched Fabric</span>
            {stitchingOption === "unstitched" && (
              <Check className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73]" />
            )}
          </div>
          <span className="text-[10px] text-[#8C733E] dark:text-[#DFBA73] font-medium">Included (Free)</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setStitchingOption("custom-blouse");
            handleUpdate("custom-blouse");
          }}
          className={`p-3 rounded-xl text-left border transition-all text-xs flex flex-col justify-between ${
            stitchingOption === "custom-blouse"
              ? "bg-[#C5A059]/20 border-[#8C733E] dark:border-[#DFBA73] text-[#1C1A17] dark:text-[#FAF8F5]"
              : "bg-[#FAF7F2] dark:bg-[#141210] border-[#C5A059]/20 text-[#6B6358] dark:text-[#A6A096] hover:border-[#C5A059]/40"
          }`}
        >
          <div className="flex items-center justify-between w-full mb-1">
            <span className="font-semibold text-xs">Bespoke Blouse</span>
            {stitchingOption === "custom-blouse" && (
              <Check className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73]" />
            )}
          </div>
          <span className="text-[10px] text-[#8C733E] dark:text-[#DFBA73] font-medium">+ ₹4,500</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setStitchingOption("pre-draped-saree");
            handleUpdate("pre-draped-saree");
          }}
          className={`p-3 rounded-xl text-left border transition-all text-xs flex flex-col justify-between ${
            stitchingOption === "pre-draped-saree"
              ? "bg-[#C5A059]/20 border-[#8C733E] dark:border-[#DFBA73] text-[#1C1A17] dark:text-[#FAF8F5]"
              : "bg-[#FAF7F2] dark:bg-[#141210] border-[#C5A059]/20 text-[#6B6358] dark:text-[#A6A096] hover:border-[#C5A059]/40"
          }`}
        >
          <div className="flex items-center justify-between w-full mb-1">
            <span className="font-semibold text-xs">Pre-Pleated Drape</span>
            {stitchingOption === "pre-draped-saree" && (
              <Check className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73]" />
            )}
          </div>
          <span className="text-[10px] text-[#8C733E] dark:text-[#DFBA73] font-medium">+ ₹2,500</span>
        </button>
      </div>

      {/* Conditional Bespoke Blouse Builder */}
      {stitchingOption === "custom-blouse" && (
        <div className="pt-3 space-y-4 border-t border-[#C5A059]/20 animate-in fade-in duration-300">
          {/* Neckline Selection */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] mb-1.5 font-medium">
              Front Neckline Style
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                "Sweetheart Royal",
                "Classic Boat Neck",
                "Deep V Plunge",
                "Queen Anne High",
                "Scoop Princess",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setNeckline(item);
                    handleUpdate(stitchingOption, item, sleeve, backDesign, padding);
                  }}
                  className={`p-2 rounded-lg text-left text-xs border transition-colors ${
                    neckline === item
                      ? "bg-[#C5A059]/30 border-[#8C733E] dark:border-[#DFBA73] text-[#1C1A17] dark:text-[#FAF8F5] font-semibold"
                      : "bg-[#FAF7F2] dark:bg-[#141210] border-[#C5A059]/20 text-[#6B6358] dark:text-[#A6A096] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Sleeve Style */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] mb-1.5 font-medium">
              Sleeve Styling
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                "Elbow Length with Heavy Aari Border",
                "Full Sheer Organza with Resham Cuffs",
                "Sleeveless Corset with Padded Straps",
                "Cap Sleeve with Cutwork Scallop",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setSleeve(item);
                    handleUpdate(stitchingOption, neckline, item, backDesign, padding);
                  }}
                  className={`p-2 rounded-lg text-left text-xs border transition-colors ${
                    sleeve === item
                      ? "bg-[#C5A059]/30 border-[#8C733E] dark:border-[#DFBA73] text-[#1C1A17] dark:text-[#FAF8F5] font-semibold"
                      : "bg-[#FAF7F2] dark:bg-[#141210] border-[#C5A059]/20 text-[#6B6358] dark:text-[#A6A096] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Back Style */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8C733E] dark:text-[#DFBA73] mb-1.5 font-medium">
              Backline Design & Latkans
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                "Deep V with Handcrafted Heavy Latkans",
                "Sheer Net Illusion with Button Placket",
                "Classic Keyhole with Zari Dori",
                "Corset Tie-Up with Tassels",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setBackDesign(item);
                    handleUpdate(stitchingOption, neckline, sleeve, item, padding);
                  }}
                  className={`p-2 rounded-lg text-left text-xs border transition-colors ${
                    backDesign === item
                      ? "bg-[#C5A059]/30 border-[#8C733E] dark:border-[#DFBA73] text-[#1C1A17] dark:text-[#FAF8F5] font-semibold"
                      : "bg-[#FAF7F2] dark:bg-[#141210] border-[#C5A059]/20 text-[#6B6358] dark:text-[#A6A096] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Padding Toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#C5A059]/20 text-xs">
            <div>
              <span className="text-[#1C1A17] dark:text-[#FAF8F5] font-medium">
                Padded Bustier Cups Included
              </span>
              <p className="text-[10px] text-[#6B6358] dark:text-[#A6A096]">
                Provides seamless structure without requiring bra undergarment
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = !padding;
                setPadding(next);
                handleUpdate(stitchingOption, neckline, sleeve, backDesign, next);
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border transition-colors ${
                padding
                  ? "bg-[#C5A059] text-[#121110] border-[#8C733E] dark:border-[#DFBA73]"
                  : "bg-transparent text-[#6B6358] dark:text-[#A6A096] border-[#C5A059]/30"
              }`}
            >
              {padding ? "Padded" : "Unpadded"}
            </button>
          </div>

          <div className="flex items-start gap-2 text-[11px] text-[#8C733E] dark:text-[#DFBA73] bg-[#C5A059]/10 p-2.5 rounded-xl border border-[#C5A059]/20 font-medium">
            <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
            <span>
              Our master cutter will connect with you via WhatsApp video or provide our bespoke 12-point measurement form upon placing the order.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
