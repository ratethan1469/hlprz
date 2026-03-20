import type { HTMLAttributes } from "react";

interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  /** Inset from the start (e.g. for list item dividers). */
  inset?: boolean;
  className?: string;
}

/**
 * M3-style divider. Thin line to group content in lists or sections.
 * @see https://m3.material.io/components/divider
 */
export function Divider({ inset, className = "", ...props }: DividerProps) {
  return (
    <hr
      role="separator"
      className={`border-0 border-t border-gray-200 ${inset ? "ml-4" : ""} ${className}`}
      {...props}
    />
  );
}
