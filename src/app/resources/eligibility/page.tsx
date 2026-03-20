"use client";

import { useState } from "react";
import Link from "next/link";
import { Container, Card, Banner, Button } from "@/components/ui";
import { quizQuestions, getQuizResults, type QuizResult } from "@/lib/wiki-data";

export default function EligibilityPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<QuizResult[] | null>(null);

  const currentQ = quizQuestions[step];
  const totalSteps = quizQuestions.length;

  function handleAnswer(value: string) {
    const updated = { ...answers, [currentQ.id]: value };
    setAnswers(updated);

    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      setResults(getQuizResults(updated));
    }
  }

  function handleBack() {
    if (step > 0) setStep(step - 1);
  }

  function handleReset() {
    setStep(0);
    setAnswers({});
    setResults(null);
  }

  return (
    <Container size="narrow">
      <header>
        <h1 className="text-2xl font-bold text-brand-800 sm:text-3xl">
          Eligibility Quiz
        </h1>
        <p className="mt-1.5 text-sm text-gray-600">
          Answer 3 quick questions and get a personalized shortlist of programs
          your family likely qualifies for.
        </p>
      </header>

      <Banner variant="info" className="mt-6">
        <p className="text-sm text-brand-900">
          This quiz gives general guidance only—it is not a legal determination.
          Always verify eligibility with the relevant agency.
        </p>
      </Banner>

      {!results ? (
        <Card variant="m3-elevated" className="mt-8 px-5 py-6 sm:px-8 sm:py-8">
          {/* Progress */}
          <div className="mb-6 flex items-center gap-3">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  i <= step ? "bg-brand-500" : "bg-gray-200"
                }`}
                role="presentation"
              />
            ))}
            <span className="ml-1 text-xs font-medium text-gray-500">
              {step + 1}/{totalSteps}
            </span>
          </div>

          {/* Question */}
          <h2 className="text-lg font-semibold text-gray-900">
            {currentQ.question}
          </h2>
          {currentQ.helpText && (
            <p className="mt-1.5 text-sm text-gray-500">{currentQ.helpText}</p>
          )}

          {/* Options */}
          <fieldset className="mt-5" aria-label={currentQ.question}>
            <div className="space-y-3">
              {currentQ.options.map((opt) => {
                const isSelected = answers[currentQ.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleAnswer(opt.value)}
                    className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-left text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
                      isSelected
                        ? "border-brand-500 bg-brand-50 text-brand-800"
                        : "border-gray-200 bg-white text-gray-700 hover:border-brand-300 hover:bg-brand-50/50"
                    }`}
                    aria-pressed={isSelected}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                        isSelected
                          ? "border-brand-500 bg-brand-500"
                          : "border-gray-300 bg-white"
                      }`}
                      aria-hidden
                    >
                      {isSelected && (
                        <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 12 12">
                          <circle cx="6" cy="6" r="3" />
                        </svg>
                      )}
                    </span>
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Back button */}
          {step > 0 && (
            <div className="mt-5">
              <Button variant="text" onClick={handleBack}>
                ← Back
              </Button>
            </div>
          )}
        </Card>
      ) : (
        /* Results */
        <section className="mt-8" aria-labelledby="quiz-results">
          <h2 id="quiz-results" className="text-lg font-semibold text-brand-700">
            Your top options ({results.length})
          </h2>

          <ul className="mt-4 space-y-4">
            {results.map((r, i) => (
              <li key={i}>
                <Card variant="m3-outlined" className="px-4 py-4">
                  <h3 className="text-sm font-semibold text-gray-900">
                    {r.program}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">{r.why}</p>
                  <p className="mt-2 text-sm font-medium text-brand-700">
                    Next step: {r.nextStep}
                  </p>
                </Card>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="tonal" onClick={handleReset}>
              Retake quiz
            </Button>
            <Link
              href="/resources/checklists"
              className="inline-flex items-center justify-center rounded-full border-2 border-brand-500 bg-transparent px-5 py-2.5 text-sm font-medium text-brand-700 transition hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              See document checklists →
            </Link>
          </div>
        </section>
      )}
    </Container>
  );
}
