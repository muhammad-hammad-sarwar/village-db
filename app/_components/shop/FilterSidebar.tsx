import { useEffect, useRef, useState } from "react";
import type { FacetKey, FilterGroup } from "@/types/product";
import CheckboxGroup from "./CheckboxGroup";
import FilterSection from "./FilterSection";
import { emptyFilters, type Filters } from "./filters";

interface FilterSidebarProps {
  /**
   * Database-computed option counts for show-count groups (value → count).
   * Computed catalogue-wide in Postgres (lib/shopData.ts); when a group has
   * no counts, options render without a number.
   */
  optionCounts?: Partial<Record<FacetKey, Record<string, number>>>;
  groups: FilterGroup[];
  filters: Filters;
  onChange: (filters: Filters) => void;
  title?: string;
  clearLabel?: string;
  priceTitle?: string;
}

const DEBOUNCE_MS = 400;

export default function FilterSidebar({
  optionCounts,
  groups,
  filters,
  onChange,
  title = "Filters",
  clearLabel = "Clear All",
  priceTitle = "Price Range",
}: FilterSidebarProps) {
  // Local state for price inputs to allow typing without immediate URL updates
  const [localMin, setLocalMin] = useState(filters.min);
  const [localMax, setLocalMax] = useState(filters.max);

  // Keep local state in sync when the props change (e.g., URL changes from
  // elsewhere) — done during render, so a prop change is visible in the same
  // commit instead of after one.
  const [prevFilters, setPrevFilters] = useState({
    min: filters.min,
    max: filters.max,
  });
  if (prevFilters.min !== filters.min || prevFilters.max !== filters.max) {
    setPrevFilters({ min: filters.min, max: filters.max });
    setLocalMin(filters.min);
    setLocalMax(filters.max);
  }

  // Debounced callback refs
  const minTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const maxTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const debouncedSetMin = (value: string) => {
    setLocalMin(value);
    if (minTimeoutRef.current) clearTimeout(minTimeoutRef.current);
    minTimeoutRef.current = setTimeout(() => {
      onChange({ ...filters, min: value });
    }, DEBOUNCE_MS);
  };

  const debouncedSetMax = (value: string) => {
    setLocalMax(value);
    if (maxTimeoutRef.current) clearTimeout(maxTimeoutRef.current);
    maxTimeoutRef.current = setTimeout(() => {
      onChange({ ...filters, max: value });
    }, DEBOUNCE_MS);
  };

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (minTimeoutRef.current) clearTimeout(minTimeoutRef.current);
      if (maxTimeoutRef.current) clearTimeout(maxTimeoutRef.current);
    };
  }, []);
  const renderGroup = ({ key, title, options, showCount }: FilterGroup) => (
    <FilterSection key={key} title={title}>
      <CheckboxGroup
        options={options.map((value) => ({
          value,
          count: showCount ? optionCounts?.[key]?.[value] ?? 0 : undefined,
        }))}
        selected={filters.selected[key] ?? []}
        onChange={(next) =>
          onChange({
            ...filters,
            selected: { ...filters.selected, [key]: next },
          })
        }
      />
    </FilterSection>
  );

  // Price sits right after the first group in the design
  const [first, ...rest] = groups;

  return (
    <div>
      <div className="flex items-center justify-between pb-5">
        <h2 className="font-slab text-lg font-semibold text-forest-deep">
          {title}
        </h2>
        <button
          type="button"
          onClick={() => onChange(emptyFilters)}
          className="cursor-pointer px-1.5 text-xs font-medium text-muted hover:text-maroon"
        >
          {clearLabel}
        </button>
      </div>

      {first && renderGroup(first)}

      <FilterSection title={priceTitle}>
        <div className="flex items-center gap-2">
          <div className="contents">
            <input
              type="number"
              min="0"
              inputMode="decimal"
              aria-label="Minimum price"
              placeholder="Min"
              value={localMin}
              onChange={(e) => debouncedSetMin(e.target.value)}
              className="w-full min-w-0 rounded-chip border border-line bg-white px-2.5 py-2 text-[13px]"
            />
          </div>
          <span className="text-muted">—</span>
          <div className="contents">
            <input
              type="number"
              min="0"
              inputMode="decimal"
              aria-label="Maximum price"
              placeholder="Max"
              value={localMax}
              onChange={(e) => debouncedSetMax(e.target.value)}
              className="w-full min-w-0 rounded-chip border border-line bg-white px-2.5 py-2 text-[13px]"
            />
          </div>
        </div>
      </FilterSection>

      {rest.map(renderGroup)}
    </div>
  );
}
