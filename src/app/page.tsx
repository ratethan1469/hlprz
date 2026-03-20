import Link from "next/link";
import { Container, Card } from "@/components/ui";

const pillars = [
  {
    icon: "vision",
    title: "Vision",
    question: "What does a great life look like?",
    body: "Before you can plan, you need to know where you're headed. We help you define what success and happiness look like for your loved one — today and in the future.",
  },
  {
    icon: "financial",
    title: "Financial",
    question: "How do I protect and grow what we have?",
    body: "ABLE accounts, special needs trusts, benefits you may be missing, and savings strategies that won't put your family at risk. Real numbers, real steps.",
  },
  {
    icon: "legal",
    title: "Legal",
    question: "Is our family legally protected?",
    body: "Guardianship, estate plans, powers of attorney, and the trusts that keep benefits safe. We help you understand what's in place and what's still missing.",
  },
  {
    icon: "communication",
    title: "Communication",
    question: "Does everyone know the plan?",
    body: "Your future support team — the people who step in when you can't — needs to know your child's routines, needs, and your wishes. A Letter of Intent makes that possible.",
  },
];

function PillarIcon({ icon, className }: { icon: string; className?: string }) {
  const cls = className || "h-8 w-8 text-brand-600";
  switch (icon) {
    case "vision":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case "financial":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      );
    case "legal":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
        </svg>
      );
    case "communication":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50 to-white px-4 pb-16 pt-12 text-center sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-2xl">
          <div data-aos="zoom-in" data-aos-duration="600" className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 sm:h-20 sm:w-20">
            <svg className="h-8 w-8 text-brand-600 sm:h-10 sm:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </div>

          <h1 data-aos="fade-up" data-aos-delay="100" className="text-3xl font-bold tracking-tight text-brand-800 sm:text-4xl md:text-5xl">
            What happens to your child
            <br />
            <span className="text-brand-600">when you can&apos;t be there?</span>
          </h1>

          <p data-aos="fade-up" data-aos-delay="200" className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            Every parent of a child with special needs carries this question. HLPRZ helps you
            build a real plan — not just benefits, but a complete roadmap for your loved one&apos;s
            lifetime — so you can finally breathe.
          </p>

          <div data-aos="fade-up" data-aos-delay="350" className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/questionnaire"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-lg font-semibold text-white shadow-m3-2 transition hover:bg-brand-700 hover:shadow-m3-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              Build my plan — free
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <span className="text-sm text-gray-500">5 minutes. Private. No sign-up.</span>
          </div>
        </div>
      </section>

      {/* The question that keeps you up */}
      <Container size="narrow">
        <section aria-labelledby="the-fear" data-aos="fade-up">
          <Card variant="m3-filled" className="px-6 py-8 sm:px-10 sm:py-10">
            <h2 id="the-fear" className="text-xl font-bold text-brand-800 sm:text-2xl">
              You&apos;re not alone in this.
            </h2>
            <div className="mt-5 space-y-3 text-base leading-relaxed text-gray-700">
              <p>
                <em>Who will step in for me? Will they know what my child needs?
                Will the money be protected? Did I set things up right — or did I miss something?</em>
              </p>
              <p>
                These questions follow you everywhere. Most families try to plan alone — juggling
                SSA websites, legal jargon, and conflicting advice from well-meaning people who
                don&apos;t really understand.
              </p>
              <p className="font-medium text-brand-800">
                HLPRZ gives you a complete, personalized plan covering every part of your
                family&apos;s future — built in minutes, not months. And it&apos;s free.
              </p>
            </div>
          </Card>
        </section>
      </Container>

      {/* The 4 pillars */}
      <Container size="narrow">
        <section aria-labelledby="four-pillars">
          <h2 id="four-pillars" data-aos="fade-up" className="text-center text-xl font-bold text-brand-800 sm:text-2xl">
            A real plan covers four things
          </h2>
          <p data-aos="fade-up" data-aos-delay="100" className="mx-auto mt-3 max-w-lg text-center text-gray-600">
            Benefits alone aren&apos;t a plan. A real special needs plan addresses every part of
            your family&apos;s future.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Card key={p.icon} variant="m3-outlined" className="px-6 py-6" data-aos="fade-up" data-aos-delay={150 + i * 100}>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100">
                    <PillarIcon icon={p.icon} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-brand-800">{p.title}</h3>
                    <p className="text-sm font-medium text-brand-600">{p.question}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{p.body}</p>
              </Card>
            ))}
          </div>
        </section>
      </Container>

      {/* How it works */}
      <Container size="narrow">
        <section aria-labelledby="how-it-works">
          <h2 id="how-it-works" data-aos="fade-up" className="text-center text-xl font-bold text-brand-800 sm:text-2xl">
            How HLPRZ works
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              {
                step: "1",
                title: "Tell us your situation",
                body: "Your relationship, your loved one's needs, what's already in place, and what keeps you up at night.",
              },
              {
                step: "2",
                title: "AI builds your plan",
                body: "We analyze your answers across all four pillars — vision, financial, legal, and communication — and create a personalized roadmap.",
              },
              {
                step: "3",
                title: "Take the first step",
                body: "Concrete next steps you can take today. Who to call, what to set up, and how to get your support team on the same page.",
              },
            ].map((item, i) => (
              <Card key={item.step} variant="m3-filled" className="px-5 py-6 text-center" data-aos="fade-up" data-aos-delay={i * 150}>
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-lg font-bold text-white">
                  {item.step}
                </div>
                <h3 className="mt-4 text-base font-semibold text-brand-800">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.body}</p>
              </Card>
            ))}
          </div>
        </section>
      </Container>

      {/* What you'll get */}
      <Container size="narrow">
        <section aria-labelledby="what-you-get">
          <h2 id="what-you-get" data-aos="fade-up" className="text-center text-xl font-bold text-brand-800 sm:text-2xl">
            Your plan will cover
          </h2>
          <div className="mx-auto mt-8 max-w-md">
            <ul className="space-y-4">
              {[
                "Benefits you qualify for that you might be missing",
                "How to save and grow assets without losing SSI or Medicaid",
                "Legal protections you need: trusts, guardianship, estate plan",
                "How to build a future support team and what they need to know",
                "A Letter of Intent outline — your child's routines, needs, and wishes",
                "State-specific resources and phone numbers to get started",
              ].map((item, i) => (
                <li key={item} className="flex items-start gap-3" data-aos="fade-left" data-aos-delay={i * 80}>
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Container>

      {/* CTA */}
      <section className="bg-brand-50 px-4 py-16 text-center">
        <div className="mx-auto max-w-lg" data-aos="fade-up">
          <h2 className="text-xl font-bold text-brand-800 sm:text-2xl">
            You don&apos;t have to do this alone.
          </h2>
          <p className="mt-3 text-gray-600">
            In about 5 minutes, you&apos;ll have a personalized plan that covers your
            loved one&apos;s benefits, legal protections, and future support — tailored
            to your family.
          </p>
          <Link
            href="/questionnaire"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-m3-2 transition hover:bg-brand-700 hover:shadow-m3-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            Start my plan
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Why free */}
      <Container size="narrow">
        <section className="text-center" aria-labelledby="why-free" data-aos="fade-up">
          <h2 id="why-free" className="text-lg font-semibold text-brand-700">
            Why this is free
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-600">
            Planning for your child&apos;s future shouldn&apos;t cost $6,800.
            Families caring for loved ones with special needs already face enough barriers.
            HLPRZ is free, private, and built by people who understand.
            No accounts, no paywalls, no data collection.
          </p>
        </section>
      </Container>
    </>
  );
}
