import type { Metadata } from "next";
import { StateBanner } from "@/components/StateBanner";
import { Container, Card, Banner } from "@/components/ui";
import { getStateName } from "@/lib/states";
import { getStateData } from "@/lib/stateData";

export const metadata: Metadata = {
  title: "Organizations — HLPRZ",
  description:
    "Trusted organizations and direct links for families with disabilities — by condition, topic, and state.",
};

const byCondition = [
  {
    name: "Autism",
    orgs: [
      { name: "Autism Society of America", url: "https://www.autism-society.org", what: "Local chapters in every state, support groups, resource navigation." },
      { name: "Organization for Autism Research (OAR)", url: "https://researchautism.org", what: "Free guides for families, teachers, and first responders." },
      { name: "Autism Speaks Resource Guide", url: "https://www.autismspeaks.org/resource-guide", what: "Searchable database of providers, services, and supports by ZIP code." },
    ],
  },
  {
    name: "Down syndrome",
    orgs: [
      { name: "National Down Syndrome Society (NDSS)", url: "https://www.ndss.org", what: "Advocacy, resources, and a helpline: 1-800-221-4602." },
      { name: "Global Down Syndrome Foundation", url: "https://www.globaldownsyndrome.org", what: "Research, medical care guides, and educational resources." },
      { name: "National Down Syndrome Congress", url: "https://www.ndsccenter.org", what: "Annual convention, local affiliate network, and parent guides." },
    ],
  },
  {
    name: "Intellectual & developmental disabilities (general)",
    orgs: [
      { name: "The Arc", url: "https://thearc.org", what: "Largest national organization. Local chapters in most states. Benefits help, housing, employment, legal advocacy." },
      { name: "Easterseals", url: "https://www.easterseals.com", what: "Therapy, employment, camps, and assistive technology services." },
      { name: "United Way 211", url: "https://www.211.org", what: "Dial 211 from any phone. Free referrals to local food, housing, health, and disability services." },
    ],
  },
  {
    name: "Physical disabilities & chronic conditions",
    orgs: [
      { name: "United Spinal Association", url: "https://unitedspinal.org", what: "Spinal cord injury and disease resources, peer support, advocacy." },
      { name: "Muscular Dystrophy Association", url: "https://www.mda.org", what: "Care centers, support groups, equipment assistance, summer camps." },
      { name: "Brain Injury Association of America", url: "https://www.biausa.org", what: "State affiliates, resource directory, helpline: 1-800-444-6443." },
    ],
  },
];

const byTopic = [
  {
    topic: "Benefits & legal help",
    resources: [
      { name: "Benefits.gov", url: "https://www.benefits.gov", what: "Federal tool to find every benefit you might qualify for." },
      { name: "Social Security Administration", url: "https://www.ssa.gov", what: "Apply for SSI/SSDI, check status, find your local office." },
      { name: "State Protection & Advocacy (P&A)", url: "https://www.ndrn.org/about/ndrn-member-agencies/", what: "Free legal help for people with disabilities. One in every state." },
      { name: "NAELA (Special needs attorneys)", url: "https://www.naela.org", what: "Find an attorney who specializes in special needs trusts and benefits." },
    ],
  },
  {
    topic: "ABLE accounts",
    resources: [
      { name: "ABLE National Resource Center", url: "https://www.ablenrc.org", what: "Compare ABLE programs, learn the rules, find your state's plan." },
      { name: "National ABLE Alliance", url: "https://savewithable.com", what: "Multi-state ABLE platform. You can open an account in any participating state." },
    ],
  },
  {
    topic: "Education & school rights",
    resources: [
      { name: "Parent Center Hub", url: "https://www.parentcenterhub.org", what: "Find your state's Parent Training and Information Center (PTI). Free help with IEPs and school rights." },
      { name: "Understood.org", url: "https://www.understood.org", what: "Practical guides for learning and thinking differences. Free." },
      { name: "Wrightslaw", url: "https://www.wrightslaw.com", what: "Special education law, advocacy, and IEP strategies for parents." },
    ],
  },
  {
    topic: "Employment",
    resources: [
      { name: "Ticket to Work", url: "https://choosework.ssa.gov", what: "Try working without losing SSI/SSDI. Helpline: 1-866-968-7842." },
      { name: "Job Accommodation Network (JAN)", url: "https://askjan.org", what: "Free guidance on workplace accommodations. Call 1-800-526-7234." },
      { name: "AbilityOne", url: "https://www.abilityone.gov", what: "Federal employment program for people who are blind or severely disabled." },
    ],
  },
  {
    topic: "Housing",
    resources: [
      { name: "HUD (Section 8 locator)", url: "https://www.hud.gov/program_offices/public_indian_housing/pha/contacts", what: "Find your local Public Housing Authority to apply for housing vouchers." },
      { name: "National Low Income Housing Coalition", url: "https://nlihc.org", what: "Policy updates and tools to find affordable housing by state." },
    ],
  },
  {
    topic: "Crisis & emergency help",
    resources: [
      { name: "211", url: "https://www.211.org", what: "Dial 211 from any phone. Connects you to local food, rent help, utilities, and more." },
      { name: "988 Suicide & Crisis Lifeline", url: "https://988lifeline.org", what: "Call or text 988. Free, confidential, 24/7." },
      { name: "SAMHSA National Helpline", url: "https://www.samhsa.gov/find-help/national-helpline", what: "Mental health and substance use referrals. 1-800-662-4357. Free, 24/7." },
    ],
  },
];

interface OrganizationsPageProps {
  searchParams: Promise<{ state?: string }> | { state?: string };
}

export default async function OrganizationsPage({ searchParams }: OrganizationsPageProps) {
  const params = await Promise.resolve(searchParams);
  const stateCode = params.state ?? null;
  const stateName = getStateName(stateCode);
  const stateData = getStateData(stateCode);

  return (
    <Container size="narrow">
      <header>
        <h1 className="text-2xl font-bold text-brand-800 sm:text-3xl">
          Organizations
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          Trusted organizations with direct links. Every resource listed here is
          free to access. Click through to find help in your area.
        </p>
      </header>

      <StateBanner stateCode={stateCode} pageContext="organizations" />

      {stateData && (
        <Card as="aside" variant="m3-filled" className="mb-6 px-5 py-4">
          <h2 className="text-sm font-semibold text-brand-800">
            Key contacts in {stateData.name}
          </h2>
          <ul className="mt-2 space-y-1.5 text-sm text-gray-600">
            <li>
              <strong>Disability agency:</strong>{" "}
              <a href={stateData.ddAgencyUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-600 underline decoration-brand-300 underline-offset-2 hover:text-brand-700">
                {stateData.ddAgency} →
              </a>
            </li>
            <li>
              <strong>Medicaid:</strong>{" "}
              <a href={stateData.medicaidUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-600 underline decoration-brand-300 underline-offset-2 hover:text-brand-700">
                {stateData.name} Medicaid →
              </a>
            </li>
            <li>
              <strong>ABLE program:</strong>{" "}
              <a href={stateData.ableProgram.url} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-600 underline decoration-brand-300 underline-offset-2 hover:text-brand-700">
                {stateData.ableProgram.name} →
              </a>
            </li>
            <li>
              Search &quot;<strong>Protection &amp; Advocacy {stateData.name}</strong>&quot;
              for free legal help, and &quot;<strong>The Arc {stateData.name}</strong>&quot; for local chapter.
            </li>
          </ul>
        </Card>
      )}

      <section className="mt-8" aria-labelledby="by-condition">
        <h2
          id="by-condition"
          className="text-lg font-semibold text-brand-700"
        >
          By condition
        </h2>
        <div className="mt-4 space-y-4">
          {byCondition.map((group) => (
            <Card
              key={group.name}
              variant="m3-outlined"
              className="px-5 py-4"
            >
              <h3 className="text-sm font-semibold text-gray-900">
                {group.name}
              </h3>
              <ul className="mt-2 space-y-2">
                {group.orgs.map((org) => (
                  <li key={org.name} className="text-sm">
                    <a
                      href={org.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-brand-600 underline decoration-brand-300 underline-offset-2 hover:text-brand-700"
                    >
                      {org.name}
                    </a>
                    <span className="text-gray-500"> — {org.what}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="by-topic">
        <h2
          id="by-topic"
          className="text-lg font-semibold text-brand-700"
        >
          By topic
        </h2>
        <div className="mt-4 space-y-4">
          {byTopic.map((group) => (
            <Card
              key={group.topic}
              variant="m3-outlined"
              className="px-5 py-4"
            >
              <h3 className="text-sm font-semibold text-gray-900">
                {group.topic}
              </h3>
              <ul className="mt-2 space-y-2">
                {group.resources.map((res) => (
                  <li key={res.name} className="text-sm">
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-brand-600 underline decoration-brand-300 underline-offset-2 hover:text-brand-700"
                    >
                      {res.name}
                    </a>
                    <span className="text-gray-500"> — {res.what}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <Banner variant="info" className="mt-10">
        <p>
          All links go to official or widely trusted nonprofit sites. If a link
          is broken, search the organization name — they may have updated their
          URL. When in doubt, dial <strong>211</strong> for free local referrals.
        </p>
      </Banner>
    </Container>
  );
}
