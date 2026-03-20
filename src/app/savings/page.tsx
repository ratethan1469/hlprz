import type { Metadata } from "next";
import { Container, Card, Banner } from "@/components/ui";

export const metadata: Metadata = {
  title: "Savings & Budgeting — HLPRZ",
  description:
    "How to save money without losing your benefits. Practical strategies with real numbers for families with disabilities on limited incomes.",
};

const strategies = [
  {
    title: "Save in an ABLE account — not your bank account",
    plain: "Money in an ABLE account doesn't count against your SSI, Medicaid, or SNAP.",
    details:
      "If you're on SSI, you can only have $2,000 in your bank account. But you can have up to $100,000 in an ABLE account and it's invisible to SSI. Open one, and move your savings there. Most states let you start with $25.",
    action: "Open an ABLE account at your state's ABLE program website. Set up a small automatic monthly transfer — even $10/month.",
  },
  {
    title: "Claim every tax credit you're owed",
    plain: "Many families leave thousands of dollars on the table at tax time.",
    details:
      "EITC (Earned Income Tax Credit): up to $7,830/year for families with 3+ kids. Child Tax Credit: up to $2,000 per child. Saver's Credit: up to $1,000 for contributing to an ABLE account. You can get these even if you owe no taxes.",
    action: "File your taxes — even if your income is very low. Use IRS Free File (irs.gov/freefile) or a VITA site for free tax prep. Don't pay for tax prep if you don't have to.",
  },
  {
    title: "Reduce medical costs legally",
    plain: "You're probably paying more than you have to for health care.",
    details:
      "Ask about patient assistance programs (most drug companies have them). Request generic drugs — they're identical to brand-name and cost 80–85% less. Ask hospitals about charity care or sliding-scale fees. If you're on Medicaid, most services should have zero copay.",
    action: "Call your pharmacy and ask if a generic is available. Search NeedyMeds.org for patient assistance programs. Call the hospital billing department BEFORE a procedure to ask about financial assistance.",
  },
  {
    title: "Use benefits to free up cash",
    plain: "Every dollar you get in benefits is a dollar you can redirect to savings.",
    details:
      "SNAP can cover $200–780/month in groceries (depending on family size). LIHEAP can cover heating/cooling costs. Lifeline gives a $9.25/month phone discount. ACP ended, but check if your state has a broadband program. School meal programs provide free breakfast and lunch.",
    action: "Apply for SNAP at your state's benefits site. Call 211 for LIHEAP and other local programs. Check benefits.gov to see everything you might qualify for.",
  },
  {
    title: "Avoid debt traps",
    plain: "Payday loans charge 400%+ interest. There are better options.",
    details:
      "A $500 payday loan can cost $575 to repay in two weeks — that's 391% APR. Credit unions offer \"payday alternative loans\" at 28% max APR. Community action agencies offer emergency funds. Many churches and nonprofits have one-time help.",
    action: "If you need emergency cash, call 211 first. Check for a local credit union. Ask about emergency assistance funds from Salvation Army, St. Vincent de Paul, or community action agencies.",
  },
  {
    title: "Use a budget that actually works for tight months",
    plain: "Forget complicated budgets. Use the \"bills first\" method.",
    details:
      "When money comes in: (1) Pay rent/mortgage and utilities. (2) Buy essential food not covered by SNAP. (3) Pay for medications and medical needs. (4) Put anything left — even $5 — into your ABLE account. The goal isn't perfection, it's direction.",
    action: "Write down your income and your top 4 bills. Whatever is left goes to ABLE or an emergency envelope. Adjust monthly — some months will be tighter than others.",
  },
];

const crisisHelp = [
  {
    situation: "Can't pay rent this month",
    action:
      "Call 211 immediately. Contact your local community action agency. Apply for Emergency Rental Assistance (if available in your state). Talk to your landlord — many will accept partial payment with a plan.",
  },
  {
    situation: "Can't afford food",
    action:
      "Apply for SNAP (most SSI recipients auto-qualify). Find a food bank at feedingamerica.org. Call 211 for local meal programs. WIC if you have young children or are pregnant.",
  },
  {
    situation: "Utility shutoff notice",
    action:
      "Call your utility company and ask about medical necessity protections (many states prohibit shutoffs if someone is disabled or medically dependent). Apply for LIHEAP. Ask about budget billing to even out payments.",
  },
  {
    situation: "Medical bill you can't pay",
    action:
      "Call the billing department and ask for financial assistance or charity care (nonprofit hospitals are required to have it). Ask for an itemized bill — errors are common. Negotiate a payment plan of $10–25/month. Medical debt under $500 is no longer on credit reports.",
  },
];

export default function SavingsPage() {
  return (
    <Container size="narrow">
      <header>
        <h1 className="text-2xl font-bold text-brand-800 sm:text-3xl" data-aos="fade-up">
          Savings &amp; Budgeting
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600" data-aos="fade-up" data-aos-delay="100">
          How to keep more of your money — without risking your benefits. Real
          strategies with real numbers.
        </p>
      </header>

      <section className="mt-8" aria-labelledby="strategies-heading">
        <h2
          id="strategies-heading"
          className="text-lg font-semibold text-brand-700"
          data-aos="fade-up"
        >
          Strategies that protect your benefits
        </h2>
        <ul className="mt-4 space-y-4">
          {strategies.map((tip) => (
            <li key={tip.title} data-aos="fade-up">
              <Card variant="m3-outlined" className="px-5 py-4">
                <h3 className="text-sm font-semibold text-gray-900">
                  {tip.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-brand-700">
                  {tip.plain}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {tip.details}
                </p>
                <p className="mt-2 rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-800">
                  <strong>What to do:</strong> {tip.action}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="crisis-heading">
        <h2
          id="crisis-heading"
          className="text-lg font-semibold text-red-700"
          data-aos="fade-up"
        >
          When money is gone right now
        </h2>
        <p className="mt-1 text-sm text-gray-600" data-aos="fade-up" data-aos-delay="50">
          If you&apos;re in a financial emergency, these are the fastest paths to
          help.
        </p>
        <ul className="mt-4 space-y-3">
          {crisisHelp.map((item) => (
            <li key={item.situation} data-aos="fade-up">
              <Card
                variant="m3-outlined"
                className="border-red-100 px-5 py-4"
              >
                <h3 className="text-sm font-semibold text-red-800">
                  {item.situation}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                  {item.action}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <Banner variant="info" className="mt-10" data-aos="fade-up">
        <p>
          This is general guidance, not financial or legal advice. For
          personalized help, contact a benefits planner — many are free through
          your state&apos;s Work Incentives Planning and Assistance (WIPA)
          program. Call 1-866-968-7842 to find one.
        </p>
      </Banner>
    </Container>
  );
}
