"use client";

import type { ButtonHTMLAttributes } from "react";

type ChipVariant = "filter" | "assist" | "input";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ChipVariant;
  selected?: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Material Design 3–style chip.
 * Filter: single-select filter (e.g. state filter). Assist: action chip. Input: input chip.
 * @see https://m3.material.io/components/chips
 */
const variantStyles: Record<ChipVariant, string> = {
  filter:
    "rounded-full px-4 py-2 text-sm font-medium transition shadow-m3-1 " +
    "border border-transparent " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
  assist:
    "rounded-full px-4 py-2 text-sm font-medium transition " +
    "bg-brand-100 text-brand-800 hover:bg-brand-200 " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
  input:
    "rounded-full px-4 py-2 text-sm font-medium transition " +
    "bg-gray-100 text-gray-800 hover:bg-gray-200 " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
};

const selectedStyles: Record<ChipVariant, string> = {
  filter: "bg-brand-100 text-brand-800 border-brand-300 shadow-m3-2",
  assist: "bg-brand-200 text-brand-900",
  input: "bg-brand-50 text-brand-800 border border-brand-200",
};

export function Chip({
  variant = "filter",
  selected = false,
  className = "",
  children,
  ...props
}: ChipProps) {
  const base = variantStyles[variant];
  const selectedStyle = selected ? selectedStyles[variant] : "bg-white/80 text-gray-700 hover:bg-gray-100 border-gray-200";
  return (
    <button
      type="button"
      className={`${base} ${selectedStyle} ${className}`}
      aria-pressed={selected}
      {...props}
    >
      {children}
    </button>
  );
}
