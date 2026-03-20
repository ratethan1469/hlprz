import type { Metadata } from "next";
import { StateBanner } from "@/components/StateBanner";
import { Container, Card, Banner } from "@/components/ui";
import { getStateName } from "@/lib/states";
import { getStateData } from "@/lib/stateData";

export const metadata: Metadata = {
  title: "Investments for Disabilities — HLPRZ",
  description:
    "ABLE accounts, special needs trusts, and other ways to save and invest for people with disabilities without losing benefits. Plain language with real numbers.",
};

const topics = [
  {
    title: "ABLE accounts",
    tagline: "Save up to $100,000 without losing SSI.",
    sections: [
      {
        heading: "What is it?",
        content:
          "A tax-free savings account for people with disabilities. The money in it does NOT count as an asset for SSI, Medicaid, SNAP, or housing benefits — up to $100,000 for SSI (no limit for Medicaid).",
      },
      {
        heading: "Who qualifies?",
        content:
          "Anyone whose disability started before age 46. (This age was raised from 26 starting January 2026.) You need to be eligible for SSI/SSDI or have a doctor certify your disability.",
      },
      {
        heading: "How much can you put in?",
        content:
          "About $18,000 per year (this adjusts with inflation). If you work, you may be able to contribute extra — up to your annual earnings or $14,580, whichever is less — on top of the $18,000.",
      },
      {
        heading: "What can you spend it on?",
        content:
          "Housing, health care, education, job training, transportation, assistive technology, personal care, and more. These are called \"qualified disability expenses\" — the list is broad.",
      },
      {
        heading: "What to do",
        content:
          "Open an account through your state's ABLE program (or any state's program — you can shop around). Most can be opened online in about 15 minutes. You can start with as little as $25.",
      },
    ],
  },
  {
    title: "Special needs trusts (SNTs)",
    tagline: "Save unlimited amounts without losing benefits.",
    sections: [
      {
        heading: "What is it?",
        content:
          "A legal trust that holds money or property for a person with a disability. When set up correctly, the assets inside DON'T count against SSI, Medicaid, or other benefits — no dollar limit.",
      },
      {
        heading: "When do you need one?",
        content:
          "If your loved one is inheriting money, receiving a lawsuit settlement, or you want to save more than $100,000 for them. An SNT is also the right choice if your loved one's disability started after age 46.",
      },
      {
        heading: "Two types",
        content:
          "First-party SNT: funded with the disabled person's own money (inheritance, settlement). Must pay back Medicaid after death. Third-party SNT: funded with someone else's money (parents, grandparents). Does NOT have to pay back Medicaid. This is what most families set up.",
      },
      {
        heading: "What does it cost?",
        content:
          "A lawyer typically charges $2,000–$5,000 to set up an SNT. Some nonprofits offer pooled trusts with lower minimums (as low as $1,000 to join). If you're on a tight budget, a pooled trust may be the way to go.",
      },
      {
        heading: "What to do",
        content:
          "Find a special needs attorney through your state bar association, The Arc, or NAELA.org. Many offer free initial consultations. If you can't afford a private trust, ask about pooled trusts in your state.",
      },
    ],
  },
  {
    title: "The $2,000 SSI asset trap — and how to avoid it",
    tagline: "Yes, the limit is low. Here's what doesn't count.",
    sections: [
      {
        heading: "The rule",
        content:
          "If you're on SSI, you can't have more than $2,000 in countable assets ($3,000 for a couple). Go over by even $1, and you can lose your SSI check AND your Medicaid.",
      },
      {
        heading: "What DOESN'T count",
        content:
          "Your home (any value). One car. Household goods and personal items. Up to $100,000 in an ABLE account. Everything in a properly set-up special needs trust. Life insurance with face value under $1,500. Burial funds up to $1,500.",
      },
      {
        heading: "A real example",
        content:
          "Sarah gets SSI and has $1,800 in her bank account. Her grandmother wants to give her $5,000. If it goes into Sarah's bank account, she'll lose SSI. If it goes into an ABLE account or a special needs trust, she keeps every dollar of her SSI.",
      },
      {
        heading: "What to do",
        content:
          "If you're on SSI and someone wants to give you money, DON'T deposit it in your regular bank account. Open an ABLE account first. Tell family members to put gifts, inheritance, or other money there — or into a special needs trust.",
      },
    ],
  },
  {
    title: "Saving on a low income",
    tagline: "Even $10/month in the right account makes a difference.",
    sections: [
      {
        heading: "Start small",
        content:
          "You don't need hundreds of dollars to start. Many ABLE accounts let you open with $25. Set up automatic transfers — even $10 or $25 per month adds up to $120–$300 per year, all protected from asset limits.",
      },
      {
        heading: "Free money you might be missing",
        content:
          "Some states match ABLE contributions. The Saver's Credit can give you a tax break of up to $1,000 for contributing to an ABLE account. If you earn income, the extra ABLE contribution lets you put even more away.",
      },
      {
        heading: "Don't forget EITC",
        content:
          "The Earned Income Tax Credit can put up to $7,830 back in your pocket at tax time (2025, family with 3+ kids). Many people who qualify don't claim it. File your taxes even if your income is very low — you might get money back.",
      },
      {
        heading: "What to do",
        content:
          "Open an ABLE account and set up a small automatic monthly transfer. File taxes to claim EITC and Saver's Credit. Check if your state has an ABLE match program. Contact a benefits planner (many are free through state programs) to make sure you're not leaving money on the table.",
      },
    ],
  },
];

interface InvestmentsPageProps {
  searchParams: Promise<{ state?: string }> | { state?: string };
}

export default async function InvestmentsPage({ searchParams }: InvestmentsPageProps) {
  const params = await Promise.resolve(searchParams);
  const stateCode = params.state ?? null;
  const stateName = getStateName(stateCode);
  const stateData = getStateData(stateCode);

  return (
    <Container size="narrow">
      <header>
        <h1 className="text-2xl font-bold text-brand-800 sm:text-3xl" data-aos="fade-up">
          Investments &amp; Protected Savings
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600" data-aos="fade-up" data-aos-delay="100">
          You CAN save money without losing your benefits. Here&apos;s how — with
          real numbers, not legal jargon.
        </p>
      </header>

      <StateBanner stateCode={stateCode} pageContext="investment info" />

      {stateData && (
        <Card as="aside" variant="m3-filled" className="mb-6 px-5 py-4" data-aos="fade-up">
          <h2 className="text-sm font-semibold text-brand-800">
            ABLE in {stateData.name}
          </h2>
          <ul className="mt-2 space-y-1.5 text-sm text-gray-600">
            <li>
              <strong>Your state&apos;s ABLE program:</strong>{" "}
              <a
                href={stateData.ableProgram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-600 underline decoration-brand-300 underline-offset-2 hover:text-brand-700"
              >
                {stateData.ableProgram.name} →
              </a>
            </li>
            <li>
              You can join any state&apos;s ABLE program — compare fees and
              investment options before choosing.
            </li>
            {stateData.ssiSupplement > 0 && (
              <li>
                <strong>SSI bonus:</strong> {stateData.name} adds ~${stateData.ssiSupplement}/month
                on top of federal SSI.
              </li>
            )}
          </ul>
        </Card>
      )}

      <div className="mt-8 space-y-10">
        {topics.map((topic) => (
          <section
            key={topic.title}
            aria-labelledby={topic.title.replace(/\s+/g, "-")}
          >
            <h2
              id={topic.title.replace(/\s+/g, "-")}
              className="text-lg font-semibold text-brand-700"
              data-aos="fade-up"
            >
              {topic.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-brand-600" data-aos="fade-up" data-aos-delay="50">
              {topic.tagline}
            </p>
            <div className="mt-4 space-y-3">
              {topic.sections.map((section) => (
                <Card
                  key={section.heading}
                  variant="m3-outlined"
                  className="px-5 py-4"
                  data-aos="fade-up"
                >
                  <h3 className="text-sm font-semibold text-gray-900">
                    {section.heading}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                    {section.content}
                  </p>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Banner variant="tip" className="mt-10" data-aos="fade-up">
        <p>
          <strong>Heads up:</strong> Dollar amounts are approximate 2025–2026
          figures and adjust yearly. ABLE and trust rules are federal, but some
          details vary by state. This is an overview — talk to a special needs
          attorney or benefits planner (many are free) before making big decisions.
        </p>
      </Banner>
    </Container>
  );
}
