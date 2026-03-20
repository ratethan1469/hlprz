"use client";

import { useState } from "react";
import { Container, Card, Banner, Chip } from "@/components/ui";
import { checklists, type Checklist } from "@/lib/wiki-data";

function ChecklistCard({ checklist }: { checklist: Checklist }) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const total = checklist.items.length;
  const done = Object.values(checked).filter(Boolean).length;

  return (
    <Card variant="m3-outlined" className="px-4 py-5 sm:px-5">
      <div className="flex items-start gap-3">
        <span className="text-2xl" aria-hidden>
          {checklist.icon}
        </span>
        <div className="flex-1">
          <h3 className="text-base font-semibold text-gray-900">
            {checklist.title}
          </h3>
          <p className="mt-0.5 text-sm text-gray-500">
            {checklist.description}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
          {done}/{total}
        </span>
      </div>

      <ul className="mt-4 space-y-2" role="group" aria-label={checklist.title}>
        {checklist.items.map((item, i) => (
          <li key={i}>
            <label className="flex cursor-pointer gap-3 rounded-lg p-2 transition hover:bg-gray-50">
              <input
                type="checkbox"
                checked={!!checked[i]}
                onChange={() =>
                  setChecked((prev) => ({ ...prev, [i]: !prev[i] }))
                }
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
              />
              <span className="text-sm">
                <span
                  className={`${checked[i] ? "text-gray-400 line-through" : "text-gray-800"}`}
                >
                  {item.text}
                </span>
                {item.tip && (
                  <span className="mt-0.5 block text-xs text-gray-500">
                    {item.tip}
                  </span>
                )}
              </span>
            </label>
          </li>
        ))}
      </ul>

      {done === total && total > 0 && (
        <p className="mt-3 rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-800">
          All items checked — you&apos;re ready!
        </p>
      )}
    </Card>
  );
}

export default function ChecklistsPage() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = activeId
    ? checklists.find((c) => c.id === activeId) ?? null
    : null;

  return (
    <Container size="narrow">
      <header>
        <h1 className="text-2xl font-bold text-brand-800 sm:text-3xl">
          Document Checklists
        </h1>
        <p className="mt-1.5 text-sm text-gray-600">
          &ldquo;What do I bring?&rdquo; Check off each item before your
          appointment. Tap a checklist to expand it.
        </p>
      </header>

      <Banner variant="tip" className="mt-6">
        <p>
          <strong>Tip:</strong> Make copies of everything you submit. Keep a
          folder (digital or physical) with all disability-related documents in
          one place.
        </p>
      </Banner>

      {/* Checklist selector */}
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Checklists">
        <Chip
          variant="filter"
          selected={activeId === null}
          onClick={() => setActiveId(null)}
        >
          All
        </Chip>
        {checklists.map((c) => (
          <Chip
            key={c.id}
            variant="filter"
            selected={activeId === c.id}
            onClick={() => setActiveId(c.id)}
          >
            {c.icon} {c.title}
          </Chip>
        ))}
      </div>

      {/* Checklists */}
      <ul className="mt-6 space-y-5">
        {(active ? [active] : checklists).map((c) => (
          <li key={c.id}>
            <ChecklistCard checklist={c} />
          </li>
        ))}
      </ul>
    </Container>
  );
}
