"use client";

import type { SelectHTMLAttributes } from "react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  id: string;
  options: SelectOption[];
  "aria-label": string;
  className?: string;
}

export function Select({
  id,
  options,
  className = "",
  ...props
}: SelectProps) {
  return (
    <select
      id={id}
      className={`rounded-lg border border-brand-200 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 ${className}`}
      {...props}
    >
      {options.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}
