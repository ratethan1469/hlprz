import type { HTMLAttributes } from "react";

type CardVariant = "default" | "elevated" | "bordered" | "muted" | "m3-elevated" | "m3-filled" | "m3-outlined";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  as?: "div" | "article" | "section" | "aside";
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<CardVariant, string> = {
  default:
    "rounded-xl border border-brand-200 bg-white shadow-sm transition hover:border-brand-400 hover:shadow-md",
  elevated:
    "rounded-xl border border-brand-100 bg-white shadow-md transition hover:shadow-lg",
  bordered:
    "rounded-lg border border-brand-200 bg-white",
  muted:
    "rounded-xl border border-brand-200 bg-brand-100/50",
  // Material Design 3 card variants (https://m3.material.io/components/cards)
  "m3-elevated":
    "rounded-2xl bg-white shadow-m3-2 transition hover:shadow-m3-3",
  "m3-filled":
    "rounded-2xl bg-[var(--m3-surface-container,#f0f9f4)] transition hover:bg-brand-100/50",
  "m3-outlined":
    "rounded-2xl border-2 border-gray-200 bg-white transition hover:border-brand-300",
};

export function Card({
  variant = "default",
  as: Component = "div",
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <Component
      className={`${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
