import type { HTMLAttributes } from "react";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow";
  children: React.ReactNode;
  className?: string;
}

const sizeStyles = {
  default: "max-w-6xl",
  narrow: "max-w-4xl",
};

export function Container({
  size = "default",
  className = "",
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={`mx-auto px-4 py-10 sm:px-6 sm:py-14 ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
