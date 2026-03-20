"use client";

import { Empty } from "antd";

interface EmptyStateProps {
  description?: React.ReactNode;
  image?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Empty state placeholder using Ant Design’s built-in illustration.
 * @see https://ant.design/components/empty
 */
export function EmptyState({
  description = "No data",
  image,
  children,
  className = "",
}: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center py-8 ${className}`}>
      <Empty
        description={description}
        image={image}
      >
        {children}
      </Empty>
    </div>
  );
}
