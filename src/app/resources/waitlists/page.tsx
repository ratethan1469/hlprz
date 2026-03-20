import type { Metadata } from "next";
import { StateBanner } from "@/components/StateBanner";
import { Container, Card, Banner } from "@/components/ui";
import { getStateName } from "@/lib/states";
import { waitlistData } from "@/lib/wiki-data";

export const metadata: Metadata = {
  title: "HCBS Waiver Waitlists — HLPRZ Wiki",
  description:
    "Estimated wait times for Medicaid Home and Community-Based Services waivers by state. Track enrollment, waitlist size, and agency contacts.",
};

interface WaitlistsPageProps {
  searchParams: Promise<{ state?: string }> | { state?: string };
}

function waitBadgeColor(wait: string): string {
  if (/no formal|under 1|minimal/i.test(wait))
    return "bg-green-100 text-green-800 border-green-300";
  if (/1–[23]|2–[34]/i.test(wait))
    return "bg-amber-100 text-amber-800 border-amber-300";
  return "bg-red-100 text-red-800 border-red-300";
}

export default async function WaitlistsPage({ searchParams }: WaitlistsPageProps) {
  const params = await Promise.resolve(searchParams);
  const stateCode = params.state ?? null;
  const stateName = getStateName(stateCode);

  const entries = stateCode
    ? waitlistData.filter((e) => e.state === stateCode)
    : waitlistData;

  return (
    <Container size="narrow">
      <header>
        <h1 className="text-2xl font-bold text-brand-800 sm:text-3xl">
          HCBS Waiver Waitlist Tracker
        </h1>
        <p className="mt-1.5 text-sm text-gray-600">
          Medicaid Home and Community-Based Services waivers keep people out of
          institutions—but waitlists in many states are 10+ years. Use the state
          filter to find yours.
        </p>
      </header>

      <StateBanner stateCode={stateCode} pageContext="waitlist data" />

      <Banner variant="warning" className="mt-6">
        <p className="text-sm">
          <strong>Important:</strong> These are approximate figures based on
          publicly available data. Wait times change frequently—always verify
          with your state agency using the link on each card.
        </p>
      </Banner>

      {entries.length === 0 && stateName && (
        <Card variant="m3-filled" className="mt-6 px-4 py-6 text-center">
          <p className="text-sm text-gray-600">
            No waitlist data found for <strong>{stateName}</strong>. Try
            clearing the state filter to see all states, or contact your state
            DD/ID agency directly.
          </p>
        </Card>
      )}

      <ul className="mt-6 space-y-4">
        {entries.map((entry) => (
          <li key={entry.state}>
            <Card variant="m3-outlined" className="px-4 py-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-gray-900">
                    {getStateName(entry.state)}
                  </h2>
                  <p className="text-sm text-gray-600">{entry.waiverName}</p>
                </div>
                <span
                  className={`inline-block rounded-full border px-3 py-0.5 text-xs font-semibold ${waitBadgeColor(entry.estimatedWait)}`}
                >
                  {entry.estimatedWait}
                </span>
              </div>

              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-medium text-gray-500">Enrolled</dt>
                  <dd className="font-medium text-gray-800">{entry.enrolledApprox}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-gray-500">On waitlist</dt>
                  <dd className="font-medium text-gray-800">{entry.waitlistApprox}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-gray-500">Data from</dt>
                  <dd className="font-medium text-gray-800">{entry.lastUpdated}</dd>
                </div>
              </dl>

              <a
                href={entry.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-brand-600 hover:text-brand-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                Visit state agency →
              </a>
            </Card>
          </li>
        ))}
      </ul>

      <Banner variant="tip" className="mt-8">
        <p>
          <strong>Tip:</strong> Apply for the waiver as early as possible—even if
          your loved one is a child. The waitlist clock starts when you apply, not
          when services are needed.
        </p>
      </Banner>
    </Container>
  );
}
