"use client";

import React, { useState, useEffect } from "react";
import { Sun, Moon, Sparkles } from "lucide-react";
import { useTheme } from "@/components/common/ThemeProvider";

export function ThemeToggle({ showLabel = false }: { showLabel?: boolean }) {
  const { toggleTheme, isDark } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isPopping, setIsPopping] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleToggle = () => {
    setIsPopping(true);
    toggleTheme();
    setTimeout(() => {
      setIsPopping(false);
    }, 600);
  };

  if (!mounted) {
    return (
      <div className="w-8 h-8 rounded-full bg-[#1F1C18] border border-[#C5A059]/40 opacity-50" />
    );
  }

  return (
    <button
      onClick={handleToggle}
      type="button"
      className={`relative group flex items-center justify-center rounded-full border transition-all duration-300 focus:outline-none cursor-pointer select-none ${
        showLabel ? "px-3.5 py-1.5 gap-2" : "w-8 h-8 sm:w-9 sm:h-9"
      } ${
        isDark
          ? "bg-[#171513] hover:bg-[#201D19] border-[#C5A059]/40 hover:border-[#DFBA73] text-[#DFBA73] shadow-md shadow-black/40"
          : "bg-[#FFFFFF] hover:bg-[#FAF7F2] border-[#B88E3E]/40 hover:border-[#B88E3E] text-[#8C733E] shadow-sm shadow-[#C5A059]/20"
      } ${isPopping ? "scale-90" : "hover:scale-105 active:scale-95"}`}
      aria-label={`Switch to ${isDark ? "Day Silk (Light)" : "Midnight Noir (Dark)"} Mode`}
      title={`Switch to ${isDark ? "Day Silk (Light)" : "Midnight Noir (Dark)"} Mode`}
    >
      {/* Pop Ripple / Golden Shockwave Effect */}
      {isPopping && (
        <span
          className="absolute inset-0 rounded-full border-2 border-[#DFBA73] animate-ping pointer-events-none opacity-75"
          style={{ animationDuration: "500ms" }}
        />
      )}

      {/* Pop Floating Sparkle Particles */}
      {isPopping && (
        <>
          <span className="absolute -top-1.5 -right-1.5 text-[#DFBA73] animate-bounce pointer-events-none text-xs">
            ✨
          </span>
          <span className="absolute -bottom-1.5 -left-1.5 text-[#DFBA73] animate-bounce pointer-events-none text-xs">
            ✨
          </span>
        </>
      )}

      {/* Main Animated Icon Container */}
      <div
        className={`relative flex items-center justify-center transition-transform duration-500 ease-spring ${
          isPopping ? "rotate-180 scale-125" : "rotate-0 scale-100"
        }`}
      >
        {isDark ? (
          <div className="relative">
            <Moon className="w-4 h-4 fill-current text-[#DFBA73] transition-colors duration-300 drop-shadow-[0_0_8px_rgba(223,186,115,0.4)]" />
            <span className="absolute -top-0.5 -right-0.5 w-1 h-1 rounded-full bg-[#DFBA73] animate-pulse" />
          </div>
        ) : (
          <div className="relative">
            <Sun className="w-4 h-4 fill-current text-[#8C733E] transition-colors duration-300 drop-shadow-[0_0_8px_rgba(184,142,62,0.4)]" />
            <span className="absolute -top-0.5 -right-0.5 w-1 h-1 rounded-full bg-[#8C733E] animate-pulse" />
          </div>
        )}
      </div>

      {/* Optional Label */}
      {showLabel && (
        <span className="text-xs font-serif tracking-wider uppercase font-medium">
          {isDark ? "Midnight" : "Day Silk"}
        </span>
      )}
    </button>
  );
}
