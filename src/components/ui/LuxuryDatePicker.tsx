"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X,
  RotateCcw,
  Check,
} from "lucide-react";

interface LuxuryDatePickerProps {
  value: string; // Expected in YYYY-MM-DD format
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
  required?: boolean;
  disabled?: boolean;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAY_NAMES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function LuxuryDatePicker({
  value,
  onChange,
  label,
  placeholder = "Select Wedding / Occasion Date",
  minDate,
  maxDate,
  className = "",
  required = false,
  disabled = false,
}: LuxuryDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"days" | "months" | "years">("days");
  const containerRef = useRef<HTMLDivElement>(null);

  // Parse initial selected date or default to current date
  const parsedValueDate = useMemo(() => {
    if (!value) return null;
    const [y, m, d] = value.split("-").map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  }, [value]);

  // Track the currently viewed month & year in calendar
  const [viewDate, setViewDate] = useState<Date>(() => {
    return parsedValueDate || new Date();
  });

  // Update viewDate when value changes externally
  useEffect(() => {
    if (parsedValueDate) {
      setViewDate(parsedValueDate);
    }
  }, [parsedValueDate]);

  const currentYear = viewDate.getFullYear();
  const currentMonth = viewDate.getMonth();

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setViewMode("days");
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
        setViewMode("days");
      }
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Navigate months
  const handlePrevMonth = () => {
    setViewDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(currentYear, currentMonth + 1, 1));
  };

  // Select a specific day
  const handleSelectDay = (day: number) => {
    const selected = new Date(currentYear, currentMonth, day);
    const yyyy = selected.getFullYear();
    const mm = String(selected.getMonth() + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    onChange(`${yyyy}-${mm}-${dd}`);
    setIsOpen(false);
    setViewMode("days");
  };

  // Quick Presets
  const handleSetPreset = (monthsAhead: number) => {
    const target = new Date();
    target.setMonth(target.getMonth() + monthsAhead);
    const yyyy = target.getFullYear();
    const mm = String(target.getMonth() + 1).padStart(2, "0");
    const dd = String(target.getDate()).padStart(2, "0");
    onChange(`${yyyy}-${mm}-${dd}`);
    setViewDate(target);
    setIsOpen(false);
  };

  const handleClear = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    onChange("");
    setIsOpen(false);
  };

  const handleSelectToday = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    onChange(`${yyyy}-${mm}-${dd}`);
    setViewDate(today);
    setIsOpen(false);
  };

  // Calendar Days Calculation
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();

  // Check if a day is today
  const today = new Date();
  const isToday = (day: number) => {
    return (
      today.getDate() === day &&
      today.getMonth() === currentMonth &&
      today.getFullYear() === currentYear
    );
  };

  // Check if a day is selected
  const isSelected = (day: number) => {
    if (!parsedValueDate) return false;
    return (
      parsedValueDate.getDate() === day &&
      parsedValueDate.getMonth() === currentMonth &&
      parsedValueDate.getFullYear() === currentYear
    );
  };

  // Check if a day is disabled
  const isDateDisabled = (day: number) => {
    const d = new Date(currentYear, currentMonth, day);
    d.setHours(0, 0, 0, 0);

    if (minDate) {
      const min = new Date(minDate);
      min.setHours(0, 0, 0, 0);
      if (d < min) return true;
    }
    if (maxDate) {
      const max = new Date(maxDate);
      max.setHours(23, 59, 59, 999);
      if (d > max) return true;
    }
    return false;
  };

  // Format readable label
  const formattedDisplay = useMemo(() => {
    if (!parsedValueDate) return "";
    return parsedValueDate.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }, [parsedValueDate]);

  // Year range for year picker (currentYear - 2 to currentYear + 6)
  const yearsList = useMemo(() => {
    const baseYear = new Date().getFullYear();
    const list: number[] = [];
    for (let y = baseYear; y <= baseYear + 6; y++) {
      list.push(y);
    }
    return list;
  }, []);

  return (
    <div className={`relative w-full ${className}`} ref={containerRef}>
      {label && (
        <label className="block text-xs uppercase tracking-wider text-[#4E483E] dark:text-[#D4CFCA] mb-1.5 font-medium flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#B88E3E] dark:text-[#DFBA73]" />
            {label} {required && <span className="text-[#8C733E] dark:text-[#DFBA73]">*</span>}
          </span>
          {value && (
            <button
              type="button"
              onClick={handleClear}
              className="text-[10px] text-[#8C733E] dark:text-[#DFBA73] hover:underline uppercase tracking-widest font-semibold flex items-center gap-0.5"
            >
              <RotateCcw className="w-2.5 h-2.5" />
              Clear
            </button>
          )}
        </label>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className={`w-full flex items-center justify-between gap-3 bg-[#FAF7F2] dark:bg-[#121110] border transition-all duration-300 text-left focus:outline-none cursor-pointer group shadow-xs px-4 py-3 rounded-xl ${
          isOpen
            ? "border-[#8C733E] dark:border-[#DFBA73] ring-2 ring-[#C5A059]/20 shadow-md"
            : "border-[#C5A059]/30 hover:border-[#8C733E] dark:hover:border-[#DFBA73]"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        <div className="flex items-center gap-3 truncate">
          <div
            className={`p-1.5 rounded-lg border transition-colors ${
              value
                ? "bg-[#C5A059]/15 border-[#C5A059]/40 text-[#8C733E] dark:text-[#DFBA73]"
                : "bg-[#F3ECE2] dark:bg-[#1A1816] border-[#C5A059]/20 text-[#7A7367] dark:text-[#8A8378] group-hover:text-[#8C733E] dark:group-hover:text-[#DFBA73]"
            }`}
          >
            <CalendarIcon className="w-4 h-4" />
          </div>

          {value ? (
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm font-serif font-medium text-[#1C1A17] dark:text-[#FAF8F5] tracking-wide">
                {formattedDisplay}
              </span>
              <span className="text-[10px] text-[#8C733E] dark:text-[#DFBA73] font-mono">
                {value}
              </span>
            </div>
          ) : (
            <span className="text-xs sm:text-sm text-[#7A7367] dark:text-[#7A746D]">
              {placeholder}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {value ? (
            <div
              role="button"
              tabIndex={0}
              onClick={handleClear}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") handleClear();
              }}
              className="p-1 rounded-full text-[#7A7367] dark:text-[#9E988F] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF] hover:bg-[#C5A059]/15 transition-colors cursor-pointer"
              title="Clear selected date"
            >
              <X className="w-3.5 h-3.5" />
            </div>
          ) : (
            <span className="text-[10.5px] uppercase tracking-widest text-[#8C733E] dark:text-[#DFBA73] font-medium hidden sm:inline-block">
              Select
            </span>
          )}
        </div>
      </button>

      {/* Luxury Calendar Popover Dialog */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 z-50 w-[320px] sm:w-[360px] bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/40 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 text-[#1C1A17] dark:text-[#FDFBF7]">
          {/* Header Bar */}
          <div className="p-4 bg-gradient-to-r from-[#FAF7F2] via-[#F3ECE2] to-[#FAF7F2] dark:from-[#1D1A17] dark:via-[#24201C] dark:to-[#1D1A17] border-b border-[#C5A059]/25 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setViewMode(viewMode === "months" ? "days" : "months")
                }
                className="font-serif text-base font-semibold text-[#1C1A17] dark:text-[#FAF8F5] hover:text-[#8C733E] dark:hover:text-[#DFBA73] transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>{MONTH_NAMES[currentMonth]}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setViewMode(viewMode === "years" ? "days" : "years")
                }
                className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-[#FAF7F2] dark:bg-[#121110] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] hover:border-[#DFBA73] transition-colors cursor-pointer"
              >
                {currentYear}
              </button>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrevMonth}
                aria-label="Previous Month"
                className="p-1.5 rounded-lg text-[#6B6358] dark:text-[#D4CFCA] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF] hover:bg-[#C5A059]/20 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Next Month"
                className="p-1.5 rounded-lg text-[#6B6358] dark:text-[#D4CFCA] hover:text-[#1C1A17] dark:hover:text-[#FFFFFF] hover:bg-[#C5A059]/20 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Bridal Shortcuts */}
          <div className="px-3.5 py-2 bg-[#FAF7F2] dark:bg-[#141210] border-b border-[#C5A059]/15 flex items-center justify-between gap-1 overflow-x-auto text-[10.5px]">
            <button
              type="button"
              onClick={handleSelectToday}
              className="px-2 py-1 rounded-md text-[#6B6358] dark:text-[#D4CFCA] hover:text-[#8C733E] dark:hover:text-[#DFBA73] hover:bg-[#C5A059]/15 transition-colors whitespace-nowrap"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => handleSetPreset(1)}
              className="px-2 py-1 rounded-md text-[#6B6358] dark:text-[#D4CFCA] hover:text-[#8C733E] dark:hover:text-[#DFBA73] hover:bg-[#C5A059]/15 transition-colors whitespace-nowrap"
            >
              +1 Month
            </button>
            <button
              type="button"
              onClick={() => handleSetPreset(3)}
              className="px-2 py-1 rounded-md text-[#6B6358] dark:text-[#D4CFCA] hover:text-[#8C733E] dark:hover:text-[#DFBA73] hover:bg-[#C5A059]/15 transition-colors whitespace-nowrap font-medium"
            >
              +3 Months (Wedding)
            </button>
            <button
              type="button"
              onClick={() => handleSetPreset(6)}
              className="px-2 py-1 rounded-md text-[#6B6358] dark:text-[#D4CFCA] hover:text-[#8C733E] dark:hover:text-[#DFBA73] hover:bg-[#C5A059]/15 transition-colors whitespace-nowrap"
            >
              +6 Months
            </button>
          </div>

          {/* View Mode 1: Months Grid */}
          {viewMode === "months" && (
            <div className="p-4 grid grid-cols-3 gap-2 bg-[#FFFFFF] dark:bg-[#171513]">
              {MONTH_NAMES.map((name, index) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => {
                    setViewDate(new Date(currentYear, index, 1));
                    setViewMode("days");
                  }}
                  className={`p-2.5 rounded-xl text-xs font-serif transition-all ${
                    index === currentMonth
                      ? "bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] font-bold shadow-sm"
                      : "hover:bg-[#C5A059]/15 text-[#3E382F] dark:text-[#E8E2D9]"
                  }`}
                >
                  {name.slice(0, 3)}
                </button>
              ))}
            </div>
          )}

          {/* View Mode 2: Years Grid */}
          {viewMode === "years" && (
            <div className="p-4 grid grid-cols-3 gap-2 bg-[#FFFFFF] dark:bg-[#171513]">
              {yearsList.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => {
                    setViewDate(new Date(yr, currentMonth, 1));
                    setViewMode("days");
                  }}
                  className={`p-2.5 rounded-xl text-xs font-mono transition-all ${
                    yr === currentYear
                      ? "bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] font-bold shadow-sm"
                      : "hover:bg-[#C5A059]/15 text-[#3E382F] dark:text-[#E8E2D9]"
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          )}

          {/* View Mode 3: Days Calendar (Default) */}
          {viewMode === "days" && (
            <div className="p-4 bg-[#FFFFFF] dark:bg-[#171513] space-y-2">
              {/* Weekday Names Header */}
              <div className="grid grid-cols-7 gap-1 text-center">
                {DAY_NAMES.map((day, idx) => (
                  <div
                    key={day}
                    className={`text-[11px] font-semibold py-1 tracking-wider ${
                      idx === 0 || idx === 6
                        ? "text-[#8C733E] dark:text-[#DFBA73]"
                        : "text-[#7A7367] dark:text-[#9E988F]"
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1">
                {/* Previous Month trailing days */}
                {Array.from({ length: firstDayIndex }).map((_, i) => {
                  const dayNum = prevMonthDays - firstDayIndex + i + 1;
                  return (
                    <div
                      key={`prev-${i}`}
                      className="h-8 flex items-center justify-center text-[11px] text-[#A69E92]/40 dark:text-[#6E675D]/40 font-mono select-none"
                    >
                      {dayNum}
                    </div>
                  );
                })}

                {/* Current Month Active Days */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const selected = isSelected(day);
                  const todayDay = isToday(day);
                  const disabledDay = isDateDisabled(day);

                  return (
                    <button
                      key={`day-${day}`}
                      type="button"
                      disabled={disabledDay}
                      onClick={() => handleSelectDay(day)}
                      className={`h-8 w-8 mx-auto flex items-center justify-center rounded-xl text-xs font-mono transition-all duration-150 cursor-pointer relative ${
                        selected
                          ? "bg-gradient-to-br from-[#DFBA73] via-[#C5A059] to-[#9A7B38] text-[#121110] font-bold shadow-md shadow-[#C5A059]/30 scale-105"
                          : disabledDay
                          ? "text-[#A69E92]/30 dark:text-[#5E574F]/30 cursor-not-allowed"
                          : "text-[#1C1A17] dark:text-[#FAF8F5] hover:bg-[#C5A059]/20 hover:text-[#8C733E] dark:hover:text-[#DFBA73]"
                      } ${
                        todayDay && !selected
                          ? "border border-[#8C733E] dark:border-[#DFBA73] font-bold text-[#8C733E] dark:text-[#DFBA73]"
                          : ""
                      }`}
                    >
                      <span>{day}</span>
                      {todayDay && !selected && (
                        <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-[#8C733E] dark:bg-[#DFBA73]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Footer Ribbon */}
          <div className="p-3 bg-[#FAF7F2] dark:bg-[#121110] border-t border-[#C5A059]/20 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1 text-[11px] text-[#7A7367] dark:text-[#9E988F]">
              <Sparkles className="w-3 h-3 text-[#8C733E] dark:text-[#DFBA73]" />
              <span>Bespoke Atelier Schedule</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-3 py-1 rounded-lg bg-[#C5A059]/20 hover:bg-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] font-semibold text-xs transition-colors flex items-center gap-1"
              >
                <Check className="w-3 h-3" />
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

