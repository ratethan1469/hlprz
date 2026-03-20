"use client";

import { useState, useCallback } from "react";
import { Card } from "@/components/ui";

type Step = "benefits" | "savings" | "results";

interface Benefit {
  id: string;
  label: string;
  description: string;
}

const BENEFITS: Benefit[] = [
  { id: "ssi", label: "SSI", description: "Supplemental Security Income" },
  { id: "ssdi", label: "SSDI", description: "Social Security Disability Insurance" },
  { id: "medicaid", label: "Medicaid", description: "Health coverage" },
  { id: "snap", label: "SNAP", description: "Food stamps" },
  { id: "section8", label: "Section 8", description: "Housing voucher" },
  { id: "medicare", label: "Medicare", description: "Health insurance (65+ or SSDI)" },
];

const SAVINGS_RANGES = [
  { id: "under500", label: "Under $500", value: 250 },
  { id: "500to2000", label: "$500 – $2,000", value: 1250 },
  { id: "2000to5000", label: "$2,000 – $5,000", value: 3500 },
  { id: "5000to10000", label: "$5,000 – $10,000", value: 7500 },
  { id: "10000to50000", label: "$10,000 – $50,000", value: 30000 },
  { id: "over50000", label: "Over $50,000", value: 75000 },
];

interface Recommendation {
  title: string;
  urgency: "critical" | "important" | "good";
  message: string;
  action: string;
}

function getRecommendations(
  selectedBenefits: Set<string>,
  savingsRange: string
): Recommendation[] {
  const recs: Recommendation[] = [];
  const range = SAVINGS_RANGES.find((r) => r.id === savingsRange);
  const amount = range?.value ?? 0;
  const hasSSI = selectedBenefits.has("ssi");
  const hasMedicaid = selectedBenefits.has("medicaid");
  const hasSNAP = selectedBenefits.has("snap");
  const hasSection8 = selectedBenefits.has("section8");

  if (hasSSI && amount > 1500) {
    recs.push({
      title: "Your savings are near or over the SSI limit",
      urgency: "critical",
      message: `SSI has a $2,000 asset limit ($3,000 for couples). With ${range?.label} in savings, you're at risk of losing your SSI check. But money in an ABLE account (up to $100,000) and a special needs trust does NOT count.`,
      action:
        "Open an ABLE account immediately and move savings over $1,500 there. Don't wait — SSI reviews assets regularly.",
    });
  }

  if (hasSSI && amount <= 1500) {
    recs.push({
      title: "You have room to save — use an ABLE account",
      urgency: "important",
      message:
        "You're under the $2,000 SSI limit now, but don't save in a regular bank account. Any new savings should go straight to an ABLE account where they won't count against your SSI.",
      action:
        "Open an ABLE account and set up automatic deposits. Even $10–25/month adds up and stays protected.",
    });
  }

  if ((hasSSI || hasMedicaid) && !selectedBenefits.has("ssdi")) {
    recs.push({
      title: "ABLE account: save up to $100,000 safely",
      urgency: "important",
      message:
        "You can put about $18,000/year into an ABLE account. The first $100,000 doesn't count against SSI. For Medicaid, there's no limit on how much can be in the account. Disability must have started before age 46.",
      action:
        "Visit your state's ABLE program website or ablenrc.org to compare plans. Most let you open an account online in 15 minutes with as little as $25.",
    });
  }

  if (selectedBenefits.has("ssdi")) {
    recs.push({
      title: "SSDI has no asset limit — but watch your earnings",
      urgency: "good",
      message:
        "Unlike SSI, SSDI doesn't limit how much you can have in savings. But if you earn more than about $1,620/month from work (2025), you could lose benefits after a trial period. Ticket to Work lets you test employment safely.",
      action:
        "If you're thinking about working, call the Ticket to Work helpline: 1-866-968-7842. They'll connect you with a free benefits planner.",
    });
  }

  if (amount >= 3500) {
    recs.push({
      title: "Consider a special needs trust for larger savings",
      urgency: "important",
      message: `With ${range?.label} in savings, a special needs trust may make sense — especially for amounts over $100,000 (the ABLE limit for SSI). A third-party SNT has no cap and doesn't have to pay back Medicaid.`,
      action:
        "Find a special needs attorney at naela.org or through The Arc. Many offer free initial consultations. For smaller amounts, ask about pooled trusts (as low as $1,000 to join).",
    });
  }

  if (hasSNAP) {
    recs.push({
      title: "SNAP: make sure you're getting the full amount",
      urgency: "good",
      message:
        "SNAP benefits are based on income AND deductions. Medical expenses over $35/month for disabled household members count as a deduction and can INCREASE your SNAP benefit. Many people don't report these.",
      action:
        "When you recertify, bring receipts for medical expenses, prescriptions, and medical transportation. Ask the caseworker about the medical expense deduction.",
    });
  }

  if (hasSection8) {
    recs.push({
      title: "Section 8: know your deductions",
      urgency: "good",
      message:
        "Housing authorities deduct $480/year for each dependent and give a $400 annual disability deduction. Unreimbursed medical expenses over 3% of income also count. These lower your calculated income, which lowers your rent.",
      action:
        "At your next recertification, bring documentation of medical expenses and make sure all deductions are applied. Ask your housing authority for a breakdown.",
    });
  }

  if (hasMedicaid && !hasSSI) {
    recs.push({
      title: "Medicaid without SSI: check your state's rules",
      urgency: "important",
      message:
        "In Medicaid expansion states, there's usually no asset test — you qualify based on income (up to ~$20,800/year for an individual). In non-expansion states, rules are stricter. An ABLE account is still a smart move.",
      action:
        "Check if your state expanded Medicaid on our Programs page. If not, an ABLE account and special needs trust can protect assets.",
    });
  }

  if (recs.length === 0) {
    recs.push({
      title: "Start with an ABLE account",
      urgency: "good",
      message:
        "Based on what you've told us, an ABLE account is a great first step. It's a tax-free savings account that doesn't count against most benefit programs. You can start with as little as $25.",
      action:
        "Visit ablenrc.org to compare state ABLE programs. Open an account and set up a small automatic deposit.",
    });
  }

  return recs;
}

const urgencyStyles = {
  critical:
    "border-red-200 bg-red-50",
  important:
    "border-amber-200 bg-amber-50",
  good:
    "border-brand-200 bg-brand-50",
};

const urgencyLabels = {
  critical: "Act now",
  important: "Important",
  good: "Good to know",
};

const urgencyLabelStyles = {
  critical: "bg-red-100 text-red-800",
  important: "bg-amber-100 text-amber-800",
  good: "bg-brand-100 text-brand-800",
};

export function BenefitsSafetyCheck() {
  const [step, setStep] = useState<Step>("benefits");
  const [selectedBenefits, setSelectedBenefits] = useState<Set<string>>(
    new Set()
  );
  const [savingsRange, setSavingsRange] = useState<string>("");

  const toggleBenefit = useCallback((id: string) => {
    setSelectedBenefits((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setStep("benefits");
    setSelectedBenefits(new Set());
    setSavingsRange("");
  }, []);

  const recommendations = getRecommendations(selectedBenefits, savingsRange);

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress indicator */}
      <div className="mb-6 flex items-center justify-center gap-2" aria-hidden>
        {(["benefits", "savings", "results"] as Step[]).map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                step === s
                  ? "bg-brand-600 text-white"
                  : (["benefits", "savings", "results"].indexOf(step) > i)
                    ? "bg-brand-200 text-brand-700"
                    : "bg-gray-200 text-gray-500"
              }`}
            >
              {i + 1}
            </div>
            {i < 2 && (
              <div
                className={`h-0.5 w-8 ${
                  ["benefits", "savings", "results"].indexOf(step) > i
                    ? "bg-brand-300"
                    : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Benefits */}
      {step === "benefits" && (
        <div>
          <h3 className="text-center text-base font-semibold text-brand-800">
            What benefits do you or your family member receive?
          </h3>
          <p className="mt-1 text-center text-sm text-gray-500">
            Select all that apply. Not sure? Select the ones you think apply.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {BENEFITS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => toggleBenefit(b.id)}
                className={`rounded-xl border-2 px-4 py-3 text-left transition ${
                  selectedBenefits.has(b.id)
                    ? "border-brand-500 bg-brand-50"
                    : "border-gray-200 bg-white hover:border-brand-300"
                }`}
                aria-pressed={selectedBenefits.has(b.id)}
              >
                <span className="text-sm font-semibold text-gray-900">
                  {b.label}
                </span>
                <span className="mt-0.5 block text-xs text-gray-500">
                  {b.description}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setStep("savings")}
              disabled={selectedBenefits.size === 0}
              className="rounded-xl bg-brand-600 px-8 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Savings */}
      {step === "savings" && (
        <div>
          <h3 className="text-center text-base font-semibold text-brand-800">
            About how much do you have in savings right now?
          </h3>
          <p className="mt-1 text-center text-sm text-gray-500">
            Checking + savings accounts combined. This stays private — nothing
            is stored.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {SAVINGS_RANGES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSavingsRange(r.id)}
                className={`rounded-xl border-2 px-4 py-3 text-left transition ${
                  savingsRange === r.id
                    ? "border-brand-500 bg-brand-50"
                    : "border-gray-200 bg-white hover:border-brand-300"
                }`}
                aria-pressed={savingsRange === r.id}
              >
                <span className="text-sm font-semibold text-gray-900">
                  {r.label}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setStep("benefits")}
              className="rounded-xl border-2 border-gray-200 bg-white px-6 py-2.5 text-sm font-medium text-gray-600 transition hover:border-brand-300"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => setStep("results")}
              disabled={!savingsRange}
              className="rounded-xl bg-brand-600 px-8 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              See results →
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Results */}
      {step === "results" && (
        <div>
          <h3 className="text-center text-base font-semibold text-brand-800">
            Your personalized safety net plan
          </h3>
          <p className="mt-1 text-center text-sm text-gray-500">
            Based on your benefits (
            {Array.from(selectedBenefits)
              .map((id) => BENEFITS.find((b) => b.id === id)?.label)
              .filter(Boolean)
              .join(", ")}
            ) and savings ({SAVINGS_RANGES.find((r) => r.id === savingsRange)?.label}).
          </p>

          <div className="mt-6 space-y-4">
            {recommendations.map((rec, i) => (
              <Card
                key={i}
                variant="m3-outlined"
                className={`px-5 py-4 ${urgencyStyles[rec.urgency]}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-sm font-semibold text-gray-900">
                    {rec.title}
                  </h4>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${urgencyLabelStyles[rec.urgency]}`}
                  >
                    {urgencyLabels[rec.urgency]}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {rec.message}
                </p>
                <p className="mt-2 rounded-lg bg-white/60 px-3 py-2 text-sm text-gray-800">
                  <strong>What to do:</strong> {rec.action}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="rounded-xl border-2 border-gray-200 bg-white px-6 py-2.5 text-sm font-medium text-gray-600 transition hover:border-brand-300"
            >
              Start over
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-gray-400">
            This tool gives general guidance only. Nothing is stored or shared.
            For personalized advice, contact a benefits planner (many are free).
          </p>
        </div>
      )}
    </div>
  );
}
