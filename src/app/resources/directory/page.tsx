import type { Metadata } from "next";
import { StateBanner } from "@/components/StateBanner";
import { Container, Card, Banner } from "@/components/ui";
import { getStateName } from "@/lib/states";
import { directoryData } from "@/lib/wiki-data";

export const metadata: Metadata = {
  title: "ABLE Program Directory — HLPRZ Wiki",
  description:
    "Direct contact info for every state's ABLE savings program: emails, phone numbers, and websites. No more runarounds.",
};

interface DirectoryPageProps {
  searchParams: Promise<{ state?: string }> | { state?: string };
}

export default async function DirectoryPage({ searchParams }: DirectoryPageProps) {
  const params = await Promise.resolve(searchParams);
  const stateCode = params.state ?? null;
  const stateName = getStateName(stateCode);

  const entries = stateCode
    ? directoryData.filter((e) => e.state === stateCode)
    : directoryData;

  return (
    <Container size="narrow">
      <header>
        <h1 className="text-2xl font-bold text-brand-800 sm:text-3xl">
          ABLE Program Directory
        </h1>
        <p className="mt-1.5 text-sm text-gray-600">
          Direct contacts for every state&apos;s ABLE savings program. No
          runarounds—emails, phone numbers, and links to the right page.
        </p>
      </header>

      <StateBanner stateCode={stateCode} pageContext="directory results" />

      {entries.length === 0 && stateName && (
        <Card variant="m3-filled" className="mt-6 px-4 py-6 text-center">
          <p className="text-sm text-gray-600">
            No directory entry for <strong>{stateName}</strong>. Clear the state
            filter to see all entries, or check{" "}
            <a
              href="https://www.ablenrc.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-600 underline"
            >
              ABLE National Resource Center
            </a>.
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
                  <p className="text-sm font-medium text-brand-700">
                    {entry.programName}
                  </p>
                </div>
              </div>

              <dl className="mt-3 space-y-1.5 text-sm">
                {entry.contactName && (
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-medium text-gray-500">Contact:</dt>
                    <dd className="text-gray-800">{entry.contactName}</dd>
                  </div>
                )}
                {entry.email && (
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-medium text-gray-500">Email:</dt>
                    <dd>
                      <a
                        href={`mailto:${entry.email}`}
                        className="text-brand-600 underline hover:text-brand-800"
                      >
                        {entry.email}
                      </a>
                    </dd>
                  </div>
                )}
                {entry.phone && (
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-medium text-gray-500">Phone:</dt>
                    <dd>
                      <a
                        href={`tel:${entry.phone.replace(/[^\d+]/g, "")}`}
                        className="text-brand-600 underline hover:text-brand-800"
                      >
                        {entry.phone}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              <a
                href={entry.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-brand-600 hover:text-brand-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                Visit program website →
              </a>
            </Card>
          </li>
        ))}
      </ul>

      <Banner variant="info" className="mt-8">
        <p className="text-sm text-brand-900">
          Every state has an ABLE program (or uses another state&apos;s plan).
          You can open an account in any state&apos;s program—not just your
          own—but check for state tax deduction differences.
        </p>
      </Banner>
    </Container>
  );
}
