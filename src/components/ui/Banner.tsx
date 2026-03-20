import type { HTMLAttributes } from "react";

type BannerVariant = "info" | "tip" | "warning";

interface BannerProps extends HTMLAttributes<HTMLDivElement> {
  variant?: BannerVariant;
  children: React.ReactNode;
  className?: string;
  role?: "status" | "alert" | "region";
}

const variantStyles: Record<BannerVariant, string> = {
  info: "border-brand-200 bg-brand-50 text-brand-800",
  tip: "border-amber-200 bg-amber-50 text-amber-900",
  warning: "border-amber-300 bg-amber-100 text-amber-900",
};

export function Banner({
  variant = "info",
  className = "",
  role = "status",
  children,
  ...props
}: BannerProps) {
  return (
    <div
      role={role}
      aria-live="polite"
      className={`rounded-lg border px-4 py-2.5 text-sm ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
