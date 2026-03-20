import type { Metadata } from "next";
import { QuestionnaireFlow } from "@/components/questionnaire/QuestionnaireFlow";

export const metadata: Metadata = {
  title: "Build Your Plan — HLPRZ",
  description:
    "Answer a few questions about your family and get a personalized special needs plan covering financial protection, legal steps, and your loved one's future.",
};

export default function QuestionnairePage() {
  return (
    <div className="min-h-[70vh] bg-gradient-to-b from-brand-50/50 to-white py-10 sm:py-14">
      <div className="mx-auto mb-8 max-w-xl px-4 text-center">
        <h1 className="text-lg font-semibold text-brand-700">Build Your Plan</h1>
        <p className="mt-1 text-sm text-gray-500">
          Private and secure. Your answers stay on your device — nothing is saved or shared.
        </p>
      </div>
      <QuestionnaireFlow />
    </div>
  );
}
