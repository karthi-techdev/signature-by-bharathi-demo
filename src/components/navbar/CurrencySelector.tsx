"use client";

import React, { useState, useRef, useEffect } from "react";
import { useCurrency } from "@/components/common/CurrencyProvider";
import { ChevronDown, Globe } from "lucide-react";
import { CurrencyCode } from "@/types";

export function CurrencySelector() {
  const { currentCurrency, setCurrency, allCurrencies } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1 text-xs tracking-wider uppercase text-[#DFBA73] hover:text-[#FFFFFF] transition-colors rounded border border-[#C5A059]/30 hover:border-[#DFBA73]"
        aria-label="Change currency"
      >
        <Globe className="w-3 h-3 text-[#DFBA73]" />
        <span className="font-medium">{currentCurrency}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-[#171513] border border-[#C5A059]/35 rounded-xl shadow-2xl z-50 py-1.5 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="px-3 py-1.5 border-b border-[#C5A059]/20 text-[10px] uppercase tracking-widest text-[#9E988F]">
            Select Currency
          </div>
          {allCurrencies.map((c) => (
            <button
              key={c.code}
              onClick={() => {
                setCurrency(c.code as CurrencyCode);
                setIsOpen(false);
              }}
              className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors ${
                currentCurrency === c.code
                  ? "bg-[#C5A059]/20 text-[#DFBA73] font-semibold"
                  : "text-[#E8E2D9] hover:bg-[#25221E] hover:text-[#FFFFFF]"
              }`}
            >
              <span>{c.code} ({c.symbol.trim()})</span>
              <span className="text-[11px] text-[#A6A096]">{c.name.split(" ")[0]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
