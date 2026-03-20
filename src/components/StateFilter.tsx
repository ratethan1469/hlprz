"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { STATES } from "@/lib/states";
import { FilterChipSelect } from "@/components/ui/FilterChipSelect";

const LABEL = "Filter by state";
const ALL_STATES = "All states";

export function StateFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentState = searchParams?.get("state") ?? "";

  const handleChange = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams?.toString() ?? "");
      if (value) {
        params.set("state", value);
      } else {
        params.delete("state");
      }
      const query = params.toString();
      const base = pathname ?? "/";
      router.push(query ? `${base}?${query}` : base, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const options = useMemo(
    () => [{ value: "", label: ALL_STATES }, ...STATES.map(({ code, name }) => ({ value: code, label: name }))],
    []
  );

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="state-filter" className="sr-only">
        {LABEL}
      </label>
      <FilterChipSelect
        id="state-filter"
        value={currentState}
        options={options}
        onChange={handleChange}
        aria-label={LABEL}
        placeholder={ALL_STATES}
      />
    </div>
  );
}
