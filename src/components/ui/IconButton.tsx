"use client";

import type { ButtonHTMLAttributes } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible label (required for icon-only buttons). */
  "aria-label": string;
  children: React.ReactNode;
  className?: string;
}

/**
 * M3-style icon button. 48dp touch target, rounded.
 * @see https://m3.material.io/components/icon-buttons
 */
export function IconButton({
  className = "",
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex size-12 items-center justify-center rounded-full text-gray-600 transition hover:bg-black/8 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
