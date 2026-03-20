import Link from "next/link";
import { ResultIllustration } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-12">
      <ResultIllustration
        status={404}
        title="Page not found"
        subTitle="The page you’re looking for doesn’t exist or was moved."
        extra={
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            Back to home
          </Link>
        }
        className="[&_.ant-result-title]:text-brand-800"
      />
    </div>
  );
}
