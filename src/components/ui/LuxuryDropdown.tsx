"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Sparkles } from "lucide-react";

export interface DropdownOption {
  value: string;
  label: string;
  sublabel?: string;
  icon?: React.ReactNode;
}

interface LuxuryDropdownProps {
  options: DropdownOption[] | string[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  icon?: React.ReactNode;
  className?: string;
  buttonClassName?: string;
  menuClassName?: string;
  align?: "left" | "right";
  size?: "sm" | "md" | "lg";
}

export function LuxuryDropdown({
  options,
  value,
  onChange,
  placeholder = "Select Option",
  label,
  icon,
  className = "",
  buttonClassName = "",
  menuClassName = "",
  align = "left",
  size = "md",
}: LuxuryDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Normalize options to DropdownOption[]
  const normalizedOptions: DropdownOption[] = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );

  const selectedOption = normalizedOptions.find((opt) => opt.value === value);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs rounded-xl",
    md: "px-4 py-2.5 text-xs sm:text-sm rounded-xl",
    lg: "px-4 py-3 text-xs sm:text-sm rounded-2xl",
  };

  return (
    <div className={`relative inline-block w-full ${className}`} ref={dropdownRef}>
      {label && (
        <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-1.5 font-medium">
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`w-full flex items-center justify-between gap-3 bg-[#FAF7F2] dark:bg-[#121110] border transition-all duration-300 text-left focus:outline-none cursor-pointer group shadow-xs ${
          isOpen
            ? "border-[#8C733E] dark:border-[#DFBA73] ring-2 ring-[#C5A059]/20 shadow-md"
            : "border-[#C5A059]/30 hover:border-[#8C733E] dark:hover:border-[#DFBA73]"
        } ${sizeClasses[size]} ${buttonClassName}`}
      >
        <div className="flex items-center gap-2.5 truncate">
          {icon && <span className="text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0">{icon}</span>}
          {selectedOption?.icon && (
            <span className="text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0">{selectedOption.icon}</span>
          )}
          <span
            className={`truncate font-serif ${
              selectedOption
                ? "text-[#1C1A17] dark:text-[#FAF8F5] font-medium"
                : "text-[#7A7367] dark:text-[#8A8378]"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>

        <ChevronDown
          className={`w-4 h-4 text-[#8C733E] dark:text-[#DFBA73] transition-transform duration-300 flex-shrink-0 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {/* Floating Popover Menu */}
      {isOpen && (
        <div
          role="listbox"
          className={`absolute z-50 mt-2 min-w-[200px] w-full max-h-64 overflow-y-auto rounded-2xl bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/40 shadow-2xl p-1.5 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200 scrollbar-thin scrollbar-thumb-[#C5A059]/30 ${
            align === "right" ? "right-0" : "left-0"
          } ${menuClassName}`}
        >
          {normalizedOptions.map((option) => {
            const isSelected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-[#FAF7F2] dark:bg-[#201D19] text-[#8C733E] dark:text-[#DFBA73] font-semibold border border-[#C5A059]/30"
                    : "text-[#4E483E] dark:text-[#D4CFCA] hover:bg-[#FAF7F2] dark:hover:bg-[#201D19] hover:text-[#1C1A17] dark:hover:text-[#FAF8F5]"
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  {option.icon && (
                    <span className="text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0">{option.icon}</span>
                  )}
                  <div>
                    <p className="font-serif tracking-wide">{option.label}</p>
                    {option.sublabel && (
                      <p className="text-[10px] text-[#7A7367] dark:text-[#8A8378] mt-0.5">
                        {option.sublabel}
                      </p>
                    )}
                  </div>
                </div>

                {isSelected && (
                  <Check className="w-3.5 h-3.5 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
