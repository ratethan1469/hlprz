import { getStateName } from "@/lib/states";
import { Banner } from "@/components/ui";

interface StateBannerProps {
  stateCode: string | null | undefined;
  pageContext?: string;
}

export function StateBanner({ stateCode, pageContext = "content" }: StateBannerProps) {
  if (!stateCode) return null;
  const name = getStateName(stateCode);
  if (!name) return null;

  return (
    <Banner variant="info" className="mb-6">
      <p>
        Showing {pageContext} for <strong>{name}</strong>. Change state in the header filter.
      </p>
    </Banner>
  );
}
