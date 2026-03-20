import type { Metadata } from "next";
import Link from "next/link";
import { StateBanner } from "@/components/StateBanner";
import { Container, Card, Banner } from "@/components/ui";
import { getStateName } from "@/lib/states";
import { getStateData, type StateContact } from "@/lib/state-data";
import { federalRules } from "@/lib/federal-rules";

export const metadata: Metadata = {
  title: "Your State Guide — HLPRZ",
  description:
    "One page with everything: IRS tax credits, SSI/SSDI rules, your state's ABLE program, Medicaid contacts, and disability agency phone numbers. No more juggling 7 websites.",
};

function ContactCard({ contact, label }: { contact: StateContact; label: string }) {
  return (
    <Card variant="m3-outlined" className="px-4 py-3">
      <h3 className="text-sm font-semibold text-brand-800">{label}</h3>
      <p className="mt-1 text-sm font-medium text-gray-900">{contact.name}</p>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {contact.phone && (
          <a
            href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
            className="inline-flex items-center gap-1 text-sm text-brand-600 underline decoration-brand-300 underline-offset-2 hover:text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <PhoneIcon />
            {contact.phone}
          </a>
        )}
        {contact.url && (
          <a
            href={contact.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-brand-600 underline decoration-brand-300 underline-offset-2 hover:text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <LinkIcon />
            Website
          </a>
        )}
      </div>
    </Card>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

interface GuidePageProps {
  searchParams: Promise<{ state?: string }> | { state?: string };
}

export default async function GuidePage({ searchParams }: GuidePageProps) {
  const params = await Promise.resolve(searchParams);
  const stateCode = params.state ?? null;
  const stateName = getStateName(stateCode);
  const sd = getStateData(stateCode);

  return (
    <Container size="narrow">
      <header>
        <h1 className="text-2xl font-bold text-brand-800 sm:text-3xl" data-aos="fade-up">
          {stateName ? `${stateName} — Your Complete Guide` : "Your Complete Guide"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600" data-aos="fade-up">
          Everything in one place: federal benefit rules, tax credits, ABLE accounts, and
          {stateName ? ` ${stateName}-specific` : " state-specific"} contacts and programs.
          No more bouncing between the IRS, SSA, state portals, and scattered blogs.
        </p>
      </header>

      <StateBanner stateCode={stateCode} pageContext="your complete guide" />

      {!stateName && (
        <Banner variant="tip" className="mb-6">
          <p>
            <strong>Pick your state</strong> using the filter in the header to see your state&apos;s
            ABLE program, Medicaid office, disability agency, and advocacy contacts — all on this page.
          </p>
        </Banner>
      )}

      {/* ── State contacts ─────────────────────────────────────────────── */}
      {sd && stateName && (
        <section className="mt-8" aria-labelledby="state-contacts">
          <div className="flex items-center gap-2" data-aos="fade-up">
            <span className="text-xl" aria-hidden>📍</span>
            <h2 id="state-contacts" className="text-lg font-semibold text-brand-700">
              {stateName} — Key contacts
            </h2>
          </div>
          <p className="mt-1.5 text-sm text-gray-500">
            The agencies and organizations you&apos;d otherwise have to hunt across multiple sites. Call or visit their websites directly.
          </p>

          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            <li data-aos="fade-up" data-aos-delay="0"><ContactCard contact={sd.ableProgram} label="ABLE savings account" /></li>
            <li data-aos="fade-up" data-aos-delay="100"><ContactCard contact={sd.medicaidAgency} label="Medicaid" /></li>
            <li data-aos="fade-up" data-aos-delay="200"><ContactCard contact={sd.ddAgency} label="Developmental disabilities agency" /></li>
            <li data-aos="fade-up" data-aos-delay="300"><ContactCard contact={sd.protectionAdvocacy} label="Protection & Advocacy" /></li>
            <li data-aos="fade-up" data-aos-delay="400"><ContactCard contact={sd.vocationalRehab} label="Vocational Rehabilitation" /></li>
            <li data-aos="fade-up" data-aos-delay="500">
              <Card variant="m3-outlined" className="px-4 py-3">
                <h3 className="text-sm font-semibold text-brand-800">211 Helpline</h3>
                <p className="mt-1 text-sm text-gray-700">
                  {sd.dial211
                    ? "Dial 211 or visit 211.org for local programs, food, housing, and crisis help."
                    : "211 may have limited availability in your area. Try 211.org or contact your local social services office."}
                </p>
                {sd.dial211 && (
                  <a
                    href="tel:211"
                    className="mt-2 inline-flex items-center gap-1 text-sm text-brand-600 underline decoration-brand-300 underline-offset-2 hover:text-brand-700"
                  >
                    <PhoneIcon />
                    211
                  </a>
                )}
              </Card>
            </li>
          </ul>

          {!sd.medicaidExpanded && (
            <Banner variant="warning" className="mt-4">
              <p>
                <strong>{stateName} has not expanded Medicaid.</strong> Eligibility may be more
                limited than in expansion states. Check with your state Medicaid office about
                disability-specific pathways and waivers.
              </p>
            </Banner>
          )}

          {sd.notes && (
            <Banner variant="info" className="mt-4">
              <p>{sd.notes}</p>
            </Banner>
          )}
        </section>
      )}

      {/* ── Federal rules ──────────────────────────────────────────────── */}
      <section className="mt-10" aria-labelledby="federal-rules">
        <div className="flex items-center gap-2" data-aos="fade-up">
          <span className="text-xl" aria-hidden>🏛️</span>
          <h2 id="federal-rules" className="text-lg font-semibold text-brand-700">
            Federal rules — plain language
          </h2>
        </div>
        <p className="mt-1.5 text-sm text-gray-500">
          These rules apply everywhere. We&apos;ve translated IRS, SSA, and CMS language into
          short summaries so you don&apos;t have to decode legalese.
        </p>

        <div className="mt-5 space-y-6">
          {federalRules.map((rule) => (
            <Card key={rule.id} variant="m3-outlined" as="article" className="overflow-hidden" data-aos="fade-up">
              <div className="border-b border-gray-100 bg-brand-50/40 px-4 py-3">
                <h3 className="text-sm font-bold text-brand-800">{rule.title}</h3>
                <p className="mt-0.5 text-xs text-gray-500">
                  Source:{" "}
                  <a
                    href={rule.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-gray-300 underline-offset-2 hover:text-brand-600"
                  >
                    {rule.source}
                  </a>
                </p>
              </div>
              <div className="space-y-3 px-4 py-3">
                {rule.sections.map((s) => (
                  <div key={s.heading}>
                    <h4 className="text-sm font-semibold text-gray-800">{s.heading}</h4>
                    <p className="mt-0.5 text-sm leading-relaxed text-gray-600">{s.body}</p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Quick-reference cheat sheet ────────────────────────────────── */}
      <section className="mt-10" aria-labelledby="cheat-sheet">
        <div className="flex items-center gap-2" data-aos="fade-up">
          <span className="text-xl" aria-hidden>📋</span>
          <h2 id="cheat-sheet" className="text-lg font-semibold text-brand-700">
            Quick-reference cheat sheet
          </h2>
        </div>

        <Card variant="m3-filled" className="mt-4 overflow-x-auto px-4 py-4" data-aos="fade-up" data-aos-delay="100">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-brand-200/60 text-left">
                <th className="pb-2 pr-4 font-semibold text-brand-800">Topic</th>
                <th className="pb-2 font-semibold text-brand-800">Key number to remember</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100/80">
              <tr><td className="py-2 pr-4 text-gray-700">SSI asset limit (individual)</td><td className="py-2 text-gray-900 font-medium">$2,000</td></tr>
              <tr><td className="py-2 pr-4 text-gray-700">SSI asset limit (couple)</td><td className="py-2 text-gray-900 font-medium">$3,000</td></tr>
              <tr><td className="py-2 pr-4 text-gray-700">SSI federal benefit rate (individual)</td><td className="py-2 text-gray-900 font-medium">$967/mo (2025)</td></tr>
              <tr><td className="py-2 pr-4 text-gray-700">SSDI SGA limit</td><td className="py-2 text-gray-900 font-medium">$1,620/mo (2025)</td></tr>
              <tr><td className="py-2 pr-4 text-gray-700">ABLE — SSI exclusion</td><td className="py-2 text-gray-900 font-medium">First $100,000</td></tr>
              <tr><td className="py-2 pr-4 text-gray-700">ABLE — annual contribution cap</td><td className="py-2 text-gray-900 font-medium">$18,000 (2024)</td></tr>
              <tr><td className="py-2 pr-4 text-gray-700">Child Tax Credit (max per child)</td><td className="py-2 text-gray-900 font-medium">$2,000</td></tr>
              <tr><td className="py-2 pr-4 text-gray-700">Medical expense deduction floor</td><td className="py-2 text-gray-900 font-medium">7.5% of AGI</td></tr>
              <tr><td className="py-2 pr-4 text-gray-700">ABLE age-of-onset (starting 2026)</td><td className="py-2 text-gray-900 font-medium">Before age 46</td></tr>
              <tr><td className="py-2 pr-4 text-gray-700">Social Security help line</td><td className="py-2 text-gray-900 font-medium">1-800-772-1213</td></tr>
            </tbody>
          </table>
        </Card>
      </section>

      {/* ── What to do first ───────────────────────────────────────────── */}
      <section className="mt-10" aria-labelledby="first-steps">
        <div className="flex items-center gap-2" data-aos="fade-up">
          <span className="text-xl" aria-hidden>✅</span>
          <h2 id="first-steps" className="text-lg font-semibold text-brand-700">
            Not sure where to start? Try these steps
          </h2>
        </div>

        <ol className="mt-4 space-y-3">
          {[
            { step: "Pick your state above", detail: "Your state contacts will appear at the top of this page." },
            { step: "Call your state's Protection & Advocacy office", detail: "They're free and can tell you what programs you qualify for." },
            { step: "Apply for SSI/SSDI if you haven't", detail: "Call Social Security at 1-800-772-1213 or visit ssa.gov." },
            { step: "Check Medicaid eligibility", detail: "Call your state Medicaid office — the number is in your state contacts above." },
            { step: "Open an ABLE account", detail: "Even small contributions grow tax-free and don't count against SSI." },
            { step: "Ask about HCBS waivers", detail: "Your state DD agency can explain waitlists and available services." },
          ].map(({ step, detail }, i) => (
            <li key={i} data-aos="fade-up" data-aos-delay={i * 100}>
              <Card variant="m3-outlined" className="flex gap-3 px-4 py-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{step}</p>
                  <p className="mt-0.5 text-sm text-gray-600">{detail}</p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Resource tools ─────────────────────────────────────────── */}
      <section className="mt-10" aria-labelledby="resource-tools">
        <div className="flex items-center gap-2" data-aos="fade-up">
          <span className="text-xl" aria-hidden>🧰</span>
          <h2 id="resource-tools" className="text-lg font-semibold text-brand-700">
            Dig deeper — Resource tools
          </h2>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { href: "/resources/waitlists", icon: "⏳", title: "Waiver Waitlist Tracker", desc: "See estimated wait times for HCBS waivers in every state." },
            { href: "/resources/directory", icon: "📞", title: "ABLE Program Directory", desc: "Direct email, phone, and website for every state's ABLE coordinator." },
            { href: "/resources/eligibility", icon: "✅", title: "Eligibility Quiz", desc: "Answer 3 questions → get a shortlist of programs you likely qualify for." },
            { href: "/resources/checklists", icon: "📝", title: "Document Checklists", desc: "\"What to bring\" lists for SSI, ABLE, trusts, and doctor visits." },
          ].map(({ href, icon, title, desc }, i) => (
            <li key={href} data-aos="fade-up" data-aos-delay={i * 100}>
              <Link
                href={href}
                className="group block rounded-2xl border-2 border-gray-200 bg-white px-4 py-3 transition hover:border-brand-300 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <span className="text-lg" aria-hidden>{icon}</span>
                <h3 className="mt-1 text-sm font-semibold text-brand-800 group-hover:text-brand-600">{title}</h3>
                <p className="mt-0.5 text-sm text-gray-600">{desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Banner variant="info" className="mt-10">
        <p className="text-sm">
          <strong>Disclaimer:</strong> This guide consolidates publicly available information from the IRS, SSA, CMS,
          state agencies, and the ABLE National Resource Center. It is not legal, tax, or financial advice.
          Rules change — always verify with the source agency. Last reviewed: March 2025.
        </p>
      </Banner>
    </Container>
  );
}
