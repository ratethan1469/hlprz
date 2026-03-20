"use client";

import { Result } from "antd";

type ResultStatus = "success" | "error" | "info" | "warning" | 404 | 403 | 500;

interface ResultIllustrationProps {
  status?: ResultStatus;
  title?: React.ReactNode;
  subTitle?: React.ReactNode;
  extra?: React.ReactNode;
  className?: string;
}

/**
 * Block that shows an Ant Design Result with built-in illustration (e.g. 404, info, success).
 * Use for hero sections, error pages, or confirmation messages.
 * @see https://ant.design/components/result
 */
export function ResultIllustration({
  status = "info",
  title,
  subTitle,
  extra,
  className = "",
}: ResultIllustrationProps) {
  return (
    <Result
      status={status}
      title={title}
      subTitle={subTitle}
      extra={extra}
      className={className}
    />
  );
}
