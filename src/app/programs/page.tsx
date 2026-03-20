import type { Metadata } from "next";
import { StateBanner } from "@/components/StateBanner";
import { Container, Card, Banner } from "@/components/ui";
import { getStateName } from "@/lib/states";
import { getStateData } from "@/lib/stateData";

export const metadata: Metadata = {
  title: "Programs — HLPRZ",
  description:
    "Government and community programs for families with disabilities: SSI, SSDI, Medicaid, waivers, respite, and more — explained in plain language with real dollar amounts.",
};

const programCategories = [
  {
    title: "Cash benefits",
    items: [
      {
        name: "SSI (Supplemental Security Income)",
        plain: "Up to about $967/month if you're disabled and have very little income or savings.",
        details: "You can't have more than $2,000 in countable assets ($3,000 for a couple). But ABLE accounts and special needs trusts DON'T count. Your home and one car don't count either.",
        actionable: "Apply at your local Social Security office or at ssa.gov. You don't need a lawyer to apply.",
      },
      {
        name: "SSDI (Social Security Disability Insurance)",
        plain: "Monthly payment if you worked and paid Social Security taxes before becoming disabled.",
        details: "The average payment is about $1,500/month, but yours depends on your work history. After 24 months on SSDI, you automatically get Medicare.",
        actionable: "Apply at ssa.gov or call 1-800-772-1213. Keep records of all your doctors and treatments.",
      },
    ],
  },
  {
    title: "Health coverage",
    items: [
      {
        name: "Medicaid",
        plain: "Free or very low-cost health insurance, including doctor visits, prescriptions, hospital stays, and long-term care.",
        details: "In states that expanded Medicaid, adults earning up to about $20,800/year (138% of poverty) can qualify. In non-expansion states, rules are stricter. Many people on SSI get Medicaid automatically.",
        actionable: "Apply through your state Medicaid office or healthcare.gov. It's free to apply.",
      },
      {
        name: "Medicare",
        plain: "Health insurance from the federal government for people 65+ or those on SSDI for 2 years.",
        details: "Part A (hospital) is usually free. Part B (doctor visits) costs about $185/month in 2025. If your income is low, you may qualify for help paying the premium.",
        actionable: "You're enrolled automatically if you're on SSDI. Otherwise, apply at ssa.gov or call 1-800-772-1213.",
      },
      {
        name: "CHIP (Children's Health Insurance)",
        plain: "Low-cost health coverage for kids in families that earn too much for Medicaid but can't afford private insurance.",
        details: "Income limits vary by state but typically cover families earning up to 200–300% of the poverty level. Covers doctor visits, dental, vision, and prescriptions.",
        actionable: "Apply at healthcare.gov or your state Medicaid office. Free to apply.",
      },
    ],
  },
  {
    title: "Home care & waivers",
    items: [
      {
        name: "HCBS Waivers (Home and Community-Based Services)",
        plain: "Your state pays for care at home instead of in a nursing home or institution.",
        details: "This can cover personal care, respite, therapies, home modifications, supported employment, and more. Each state designs its own waiver programs, so what's covered varies. There are often waitlists.",
        actionable: "Contact your state's developmental disability agency or Medicaid office. Ask about ALL available waivers — many states have several.",
      },
      {
        name: "Respite care",
        plain: "Someone takes care of your loved one so you can take a break — often free or low-cost.",
        details: "Available through state agencies, nonprofits, and some churches. Can be a few hours or several days. Some waivers include respite hours.",
        actionable: "Ask your state DD agency, call 211, or contact The Arc for local options.",
      },
      {
        name: "Early intervention (ages 0–3)",
        plain: "Free or very low-cost therapy and services for babies and toddlers with developmental delays.",
        details: "Federally required in every state. Includes speech therapy, physical therapy, occupational therapy, and developmental support. A service coordinator helps you navigate.",
        actionable: "Ask your pediatrician for a referral, or call your state's early intervention program directly. You don't need a diagnosis to start.",
      },
    ],
  },
  {
    title: "Education & work",
    items: [
      {
        name: "Special education (IDEA)",
        plain: "Your child has a legal right to a free public education designed for their needs, including therapies and supports.",
        details: "Schools must provide an IEP (Individualized Education Program) with specific goals and services. This is the law from ages 3–21. You can request an evaluation at any time.",
        actionable: "Write a letter to your school requesting an evaluation. The school must respond within a set timeframe. Keep copies of everything.",
      },
      {
        name: "Vocational Rehabilitation (VR)",
        plain: "Free help finding and keeping a job for people with disabilities.",
        details: "State VR agencies provide job training, resume help, interview coaching, assistive technology, and sometimes education funding. Every state has one.",
        actionable: "Search \"vocational rehabilitation\" + your state name. Apply directly — it's free.",
      },
      {
        name: "Ticket to Work",
        plain: "Try working without losing your SSI or SSDI right away.",
        details: "You get a trial work period (9 months for SSDI) where you can earn any amount and keep your full benefits. After that, there's an extended period of eligibility. If the job doesn't work out, benefits can restart.",
        actionable: "Call the Ticket to Work helpline: 1-866-968-7842 (TTY: 1-866-833-2967). It's free.",
      },
    ],
  },
  {
    title: "Housing & food",
    items: [
      {
        name: "Section 8 / Housing Choice Vouchers",
        plain: "The government helps pay your rent. You pay about 30% of your income, the voucher covers the rest.",
        details: "Wait lists can be years long in some areas. Apply to your local Public Housing Authority (PHA). Some PHAs have preferences for people with disabilities.",
        actionable: "Find your local PHA at hud.gov. Apply even if the wait list is long — time on the list counts.",
      },
      {
        name: "SNAP (food stamps)",
        plain: "Money on a card to buy groceries. A family of 3 can get up to about $780/month.",
        details: "Most people on SSI qualify automatically in many states. Benefits are based on income, household size, and expenses. Medical expenses for disabled household members can increase your benefit.",
        actionable: "Apply at your state SNAP office or through benefits.gov. You can apply online in most states.",
      },
      {
        name: "WIC",
        plain: "Free healthy food, nutrition education, and breastfeeding support for pregnant people and kids under 5.",
        details: "Income limit is 185% of poverty (about $55,000/year for a family of 4). You get specific foods like milk, eggs, cereal, fruits, and vegetables.",
        actionable: "Find your local WIC office at fns.usda.gov/wic. Walk-ins are usually accepted.",
      },
    ],
  },
];

interface ProgramsPageProps {
  searchParams: Promise<{ state?: string }> | { state?: string };
}

export default async function ProgramsPage({ searchParams }: ProgramsPageProps) {
  const params = await Promise.resolve(searchParams);
  const stateCode = params.state ?? null;
  const stateName = getStateName(stateCode);
  const stateData = getStateData(stateCode);

  return (
    <Container size="narrow">
      <header>
        <h1 className="text-2xl font-bold text-brand-800 sm:text-3xl" data-aos="fade-up">Programs</h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600" data-aos="fade-up" data-aos-delay="100">
          Real programs, real dollar amounts, plain language. These are the programs
          most families with disabilities use. Rules and exact amounts vary by state
          and change yearly — we give you the ballpark so you know what to ask for.
        </p>
      </header>

      <StateBanner stateCode={stateCode} pageContext="programs" />

      {stateData && (
        <Card as="aside" variant="m3-filled" className="mb-6 px-5 py-4" data-aos="fade-up">
          <h2 className="text-sm font-semibold text-brand-800">Your state: {stateData.name}</h2>
          <ul className="mt-2 space-y-1.5 text-sm text-gray-600">
            <li>
              <strong>Medicaid:</strong>{" "}
              {stateData.medicaidExpanded
                ? "Your state expanded Medicaid — more people qualify (up to ~138% of poverty)."
                : "Your state has NOT expanded Medicaid. Eligibility is stricter."}
              {" "}
              <a href={stateData.medicaidUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-600 underline decoration-brand-300 underline-offset-2 hover:text-brand-700">
                State Medicaid site →
              </a>
            </li>
            {stateData.ssiSupplement > 0 && (
              <li>
                <strong>SSI supplement:</strong> {stateData.name} adds about ${stateData.ssiSupplement}/month on top of federal SSI.
              </li>
            )}
            <li>
              <strong>Disability agency:</strong>{" "}
              <a href={stateData.ddAgencyUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-600 underline decoration-brand-300 underline-offset-2 hover:text-brand-700">
                {stateData.ddAgency} →
              </a>
            </li>
            {stateData.notes && (
              <li className="italic text-gray-500">{stateData.notes}</li>
            )}
          </ul>
        </Card>
      )}

      <div className="mt-8 space-y-10">
        {programCategories.map((category) => (
          <section key={category.title} aria-labelledby={category.title.replace(/\s+/g, "-")}>
            <h2
              id={category.title.replace(/\s+/g, "-")}
              className="text-lg font-semibold text-brand-700"
              data-aos="fade-up"
            >
              {category.title}
            </h2>
            <ul className="mt-3 space-y-4">
              {category.items.map((item) => (
                <li key={item.name}>
                  <Card variant="m3-outlined" className="px-5 py-4" data-aos="fade-up">
                    <h3 className="text-sm font-semibold text-gray-900">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-brand-700">
                      {item.plain}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {item.details}
                    </p>
                    <p className="mt-2 rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-800">
                      <strong>What to do:</strong> {item.actionable}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <Banner variant="tip" className="mt-10" data-aos="fade-up">
        <p>
          <strong>Important:</strong> Dollar amounts here are approximate (2025–2026
          federal figures) and may differ in your state. Always verify with the
          agency before making decisions. Many programs have free help lines — use them.
        </p>
      </Banner>
    </Container>
  );
}
