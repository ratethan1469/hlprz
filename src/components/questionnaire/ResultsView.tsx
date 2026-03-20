"use client";

import { useEffect, useRef, useState } from "react";
import { Button, Card } from "@/components/ui";
import type { QuestionnaireAnswers } from "@/lib/questionnaire";

interface ResultsViewProps {
  answers: QuestionnaireAnswers;
  onStartOver: () => void;
}

function parseMarkdown(text: string): string {
  return text
    .replace(/### (.+)/g, '<h3 class="mt-6 mb-2 text-lg font-semibold text-brand-800">$1</h3>')
    .replace(/## (.+)/g, '<h2 class="mt-8 mb-3 text-xl font-bold text-brand-800">$1</h2>')
    .replace(/# (.+)/g, '<h1 class="mt-8 mb-3 text-2xl font-bold text-brand-800">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>')
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^\d+\.\s/gm, (match) => `<span class="font-semibold text-brand-600">${match}</span>`)
    .replace(/\n\n/g, '</p><p class="mt-3 leading-relaxed text-gray-700">')
    .replace(/\n/g, "<br />");
}

export function ResultsView({ answers, onStartOver }: ResultsViewProps) {
  const [content, setContent] = useState("");
  const [isStreaming, setIsStreaming] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchRecommendations() {
      try {
        const response = await fetch("/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers }),
        });

        if (!response.ok) {
          const err = await response.json().catch(() => ({ error: "Unknown error" }));
          throw new Error(err.error || "Failed to get recommendations");
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No response stream");

        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done || cancelled) break;
          accumulated += decoder.decode(value, { stream: true });
          setContent(accumulated);
        }

        if (!cancelled) {
          setIsStreaming(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Something went wrong");
          setIsStreaming(false);
        }
      }
    }

    fetchRecommendations();
    return () => { cancelled = true; };
  }, [answers]);

  useEffect(() => {
    if (contentRef.current && isStreaming) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [content, isStreaming]);

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <Card variant="m3-outlined" className="border-red-200 px-6 py-8">
          <h2 className="text-xl font-semibold text-red-700">Something went wrong</h2>
          <p className="mt-3 text-gray-600">{error}</p>
          <p className="mt-2 text-sm text-gray-500">
            Make sure the OPENAI_API_KEY environment variable is set.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button variant="filled" onClick={() => window.location.reload()}>
              Try again
            </Button>
            <Button variant="outlined" onClick={onStartOver}>
              Start over
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 pb-12">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-100">
          <svg className="h-8 w-8 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-brand-800">Your Special Needs Plan</h1>
        {isStreaming && (
          <p className="mt-2 text-sm text-gray-500">
            <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-brand-500" />
            Creating your personalized recommendations...
          </p>
        )}
      </div>

      <Card variant="m3-elevated" className="overflow-hidden">
        <div ref={contentRef} className="px-6 py-6 sm:px-8 sm:py-8">
          {content ? (
            <div
              className="prose-brand text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: parseMarkdown(content) }}
            />
          ) : (
            <div className="flex items-center gap-3 py-8 text-gray-500">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
              <span>Analyzing your situation...</span>
            </div>
          )}
        </div>
      </Card>

      {!isStreaming && (
        <div className="mt-8 flex flex-col items-center gap-4">
          <Card variant="m3-filled" className="w-full px-5 py-4">
            <p className="text-center text-sm font-medium text-brand-800">
              This is your starting point, not the finish line.
            </p>
            <p className="mt-1.5 text-center text-sm text-brand-700">
              A comprehensive special needs plan is a living document that grows with your family.
              This guidance is educational — always confirm details with official sources, and consider
              working with a Chartered Special Needs Consultant for your legal and financial documents.
            </p>
          </Card>
          <div className="flex gap-3">
            <Button variant="filled" onClick={() => window.print()}>
              Save / Print
            </Button>
            <Button variant="outlined" onClick={onStartOver}>
              Start over
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
