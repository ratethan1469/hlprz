import type { Metadata } from "next";
import { Container, LinkCard } from "@/components/ui";

export const metadata: Metadata = {
  title: "Resources — HLPRZ",
  description:
    "Tools and trusted organizations in one place: waitlist tracker, ABLE directory, eligibility quiz, document checklists, and organizations for disability benefits.",
};

const tools = [
  {
    title: "Waitlist Tracker",
    href: "/resources/waitlists",
    description:
      "Medicaid HCBS waiver waitlists can be 10+ years. See estimated wait times, enrollment numbers, and direct links for every state.",
    icon: "⏳",
  },
  {
    title: "Direct Directory",
    href: "/resources/directory",
    description:
      "Not just \"call Social Security\"—find the direct email, phone, and website for your state's ABLE program coordinator.",
    icon: "📞",
  },
  {
    title: "Eligibility Quiz",
    href: "/resources/eligibility",
    description:
      "Answer 3 quick questions and get a personalized shortlist of programs you likely qualify for—SSI, SSDI, ABLE, waivers, and more.",
    icon: "✅",
  },
  {
    title: "Document Checklists",
    href: "/resources/checklists",
    description:
      "\"What to bring\" lists for opening ABLE accounts, applying for SSI/SSDI, visiting the doctor, setting up a trust, and more.",
    icon: "📝",
  },
  {
    title: "Organizations",
    href: "/resources/organizations",
    description:
      "Trusted organizations with direct links — by condition, topic, and state. Every resource listed is free to access.",
    icon: "🔗",
  },
];

export default function ResourcesPage() {
  return (
    <Container size="narrow">
      <header>
        <h1 className="text-2xl font-bold text-brand-800 sm:text-3xl" data-aos="fade-up">Resources</h1>
        <p className="mt-1.5 text-sm text-gray-600" data-aos="fade-up" data-aos-delay="100">
          Hard-to-find data, tools, and trusted organizations in one place. Waitlists,
          contacts, eligibility, checklists, and direct links — the stuff families actually need.
        </p>
      </header>

      <section className="mt-8" aria-labelledby="resource-tools">
        <h2 id="resource-tools" className="sr-only">
          Resource tools
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {tools.map(({ title, href, description, icon }, i) => (
            <li key={href} data-aos="fade-up" data-aos-delay={i * 100}>
              <LinkCard href={href} className="flex h-full flex-col p-5">
                <span className="text-2xl" aria-hidden>
                  {icon}
                </span>
                <h3 className="mt-2.5 text-base font-semibold text-brand-800">
                  {title}
                </h3>
                <p className="mt-1.5 flex-1 text-sm text-gray-600">
                  {description}
                </p>
                <span className="mt-3 text-sm font-medium text-brand-600">
                  Open →
                </span>
              </LinkCard>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
