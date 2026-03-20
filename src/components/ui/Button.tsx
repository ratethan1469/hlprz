"use client";

import type { ButtonHTMLAttributes } from "react";

/** M3 button types: https://m3.material.io/components/buttons */
type ButtonVariant = "filled" | "tonal" | "outlined" | "text" | "primary" | "secondary" | "ghost" | "outline";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  // M3 names (preferred)
  filled:
    "bg-brand-600 text-white shadow-m3-1 hover:bg-brand-700 hover:shadow-m3-2 focus-visible:ring-brand-500",
  tonal:
    "bg-brand-100 text-brand-800 hover:bg-brand-200 focus-visible:ring-brand-500",
  outlined:
    "border-2 border-brand-500 bg-transparent text-brand-700 hover:bg-brand-50 focus-visible:ring-brand-500",
  text:
    "text-brand-700 hover:bg-black/6 focus-visible:ring-brand-500",
  // Legacy aliases
  primary:
    "bg-brand-600 text-white shadow-m3-1 hover:bg-brand-700 focus-visible:ring-brand-500",
  secondary:
    "bg-brand-100 text-brand-800 hover:bg-brand-200 focus-visible:ring-brand-500",
  ghost:
    "text-gray-600 hover:bg-black/6 hover:text-brand-700 focus-visible:ring-brand-500",
  outline:
    "border-2 border-brand-500 text-brand-700 hover:bg-brand-50 focus-visible:ring-brand-500",
};

export function Button({
  variant = "filled",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
