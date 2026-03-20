"use client";

import { useRef, useState, useCallback, useEffect } from "react";

interface FilterChipSelectOption {
  value: string;
  label: string;
}

interface FilterChipSelectProps {
  id: string;
  value: string;
  options: FilterChipSelectOption[];
  onChange: (value: string) => void;
  "aria-label": string;
  placeholder?: string;
  className?: string;
}

/**
 * M3-style filter chip that opens a dropdown menu. Use for single-select filters (e.g. state).
 * @see https://m3.material.io/components/chips
 */
export function FilterChipSelect({
  id,
  value,
  options,
  onChange,
  "aria-label": ariaLabel,
  placeholder = "Select…",
  className = "",
}: FilterChipSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((o) => o.value === value);
  const displayLabel = selectedOption?.label ?? placeholder;

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [open, close]);

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <button
        type="button"
        id={id}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium shadow-m3-1 transition hover:border-brand-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
          value
            ? "border-brand-300 bg-brand-100 text-brand-800 hover:bg-brand-200"
            : "border-gray-200 bg-white/90 text-gray-700 hover:bg-gray-50"
        }`}
      >
        <span>{displayLabel}</span>
        <svg
          className={`h-4 w-4 text-gray-500 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="absolute left-0 top-full z-50 mt-1 max-h-64 min-w-[12rem] overflow-auto rounded-xl border border-gray-200 bg-white py-1 shadow-m3-3"
        >
          {options.map((opt) => (
            <li key={opt.value} role="option" aria-selected={opt.value === value}>
              <button
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  close();
                }}
                className={`w-full px-4 py-2.5 text-left text-sm transition hover:bg-brand-50 ${
                  opt.value === value ? "bg-brand-100 font-medium text-brand-800" : "text-gray-700"
                }`}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
