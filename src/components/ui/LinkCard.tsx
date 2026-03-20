import Link from "next/link";
import type { ComponentProps } from "react";

type LinkCardProps = ComponentProps<typeof Link> & {
  children: React.ReactNode;
  className?: string;
};

const linkCardStyles =
  "flex h-full flex-col rounded-2xl bg-white p-6 shadow-m3-2 transition hover:shadow-m3-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2";

export function LinkCard({ className = "", children, ...props }: LinkCardProps) {
  return (
    <Link className={`${linkCardStyles} ${className}`} {...props}>
      {children}
    </Link>
  );
}
