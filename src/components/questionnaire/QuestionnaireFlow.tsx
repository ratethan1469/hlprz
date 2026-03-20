"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { questionnaireSteps, type QuestionnaireAnswers } from "@/lib/questionnaire";
import { STATES } from "@/lib/states";
import { Button, Card } from "@/components/ui";
import { StepProgress } from "./StepProgress";
import { OptionCard } from "./OptionCard";
import { ResultsView } from "./ResultsView";

type Phase = "questionnaire" | "results";

export function QuestionnaireFlow() {
  const [phase, setPhase] = useState<Phase>("questionnaire");
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({});
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [currentStep]);

  const step = questionnaireSteps[currentStep];
  const totalSteps = questionnaireSteps.length;

  const currentAnswer = answers[step.id];
  const hasAnswer = step.type === "multi"
    ? Array.isArray(currentAnswer) && currentAnswer.length > 0
    : !!currentAnswer;

  const handleSingleSelect = useCallback((optionId: string) => {
    setAnswers((prev) => ({ ...prev, [step.id]: optionId }));
  }, [step.id]);

  const handleMultiSelect = useCallback((optionId: string) => {
    setAnswers((prev) => {
      const current = (prev[step.id] as string[]) || [];
      const next = current.includes(optionId)
        ? current.filter((id) => id !== optionId)
        : [...current, optionId];
      return { ...prev, [step.id]: next };
    });
  }, [step.id]);

  const handleStateSelect = useCallback((value: string) => {
    setAnswers((prev) => ({ ...prev, [step.id]: value }));
  }, [step.id]);

  const handleTextChange = useCallback((value: string) => {
    setAnswers((prev) => ({ ...prev, [step.id]: value }));
  }, [step.id]);

  const handleNext = useCallback(() => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      setPhase("results");
    }
  }, [currentStep, totalSteps]);

  const handleBack = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1);
    }
  }, [currentStep]);

  const handleStartOver = useCallback(() => {
    setAnswers({});
    setCurrentStep(0);
    setPhase("questionnaire");
  }, []);

  if (phase === "results") {
    return <ResultsView answers={answers} onStartOver={handleStartOver} />;
  }

  return (
    <div ref={topRef} className="mx-auto max-w-2xl px-4">
      <StepProgress currentStep={currentStep} totalSteps={totalSteps} />

      <div className="mt-8">
        <h2 className="text-2xl font-bold text-brand-800">{step.title}</h2>
        <p className="mt-2 text-base text-gray-600">{step.subtitle}</p>
      </div>

      <div className="mt-6">
        {step.type === "select" ? (
          <Card variant="m3-outlined" className="p-5">
            <label htmlFor="state-select" className="mb-2 block text-sm font-medium text-gray-700">
              Select your state
            </label>
            <select
              id="state-select"
              value={(currentAnswer as string) || ""}
              onChange={(e) => handleStateSelect(e.target.value)}
              className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-base text-gray-800 transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            >
              <option value="">Choose a state...</option>
              {STATES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name}
                </option>
              ))}
            </select>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {step.options.map((option) => {
              const isSelected = step.type === "multi"
                ? (currentAnswer as string[] | undefined)?.includes(option.id) ?? false
                : currentAnswer === option.id;

              return (
                <OptionCard
                  key={option.id}
                  label={option.label}
                  description={option.description}
                  selected={isSelected}
                  onClick={() =>
                    step.type === "multi"
                      ? handleMultiSelect(option.id)
                      : handleSingleSelect(option.id)
                  }
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 pb-8">
        {currentStep > 0 ? (
          <Button variant="ghost" onClick={handleBack}>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </span>
          </Button>
        ) : (
          <div />
        )}

        <Button
          variant="filled"
          onClick={handleNext}
          disabled={step.required && !hasAnswer}
          className="min-w-[140px]"
        >
          {currentStep === totalSteps - 1 ? (
            <span className="flex items-center gap-2">
              Get my plan
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              Continue
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </span>
          )}
        </Button>
      </div>
    </div>
  );
}
