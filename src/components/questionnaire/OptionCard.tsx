"use client";

interface OptionCardProps {
  label: string;
  description?: string;
  selected: boolean;
  onClick: () => void;
}

export function OptionCard({ label, description, selected, onClick }: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group w-full rounded-2xl border-2 px-5 py-4 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
        selected
          ? "border-brand-500 bg-brand-50 shadow-m3-2"
          : "border-gray-200 bg-white hover:border-brand-300 hover:shadow-m3-1"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
            selected
              ? "border-brand-500 bg-brand-500"
              : "border-gray-300 bg-white group-hover:border-brand-400"
          }`}
        >
          {selected && (
            <svg className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <div>
          <span className={`text-base font-medium ${selected ? "text-brand-800" : "text-gray-800"}`}>
            {label}
          </span>
          {description && (
            <p className={`mt-0.5 text-sm ${selected ? "text-brand-600" : "text-gray-500"}`}>
              {description}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}
