import type { FilterGroup, Product } from "@/types/product";
import CheckboxGroup from "./CheckboxGroup";
import FilterSection from "./FilterSection";
import { emptyFilters, type Filters } from "./filters";

interface FilterSidebarProps {
  products: Product[];
  groups: FilterGroup[];
  filters: Filters;
  onChange: (filters: Filters) => void;
  title?: string;
  clearLabel?: string;
  priceTitle?: string;
}

export default function FilterSidebar({
  products,
  groups,
  filters,
  onChange,
  title = "Filters",
  clearLabel = "Clear All",
  priceTitle = "Price Range",
}: FilterSidebarProps) {
  const renderGroup = ({ key, title, options, showCount }: FilterGroup) => (
    <FilterSection key={key} title={title}>
      <CheckboxGroup
        options={options.map((value) => ({
          value,
          count: showCount
            ? products.filter((p) => p[key] === value).length
            : undefined,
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
          {(["min", "max"] as const).map((key, i) => (
            <div key={key} className="contents">
              {i === 1 && <span className="text-muted">—</span>}
              <input
                type="number"
                min="0"
                inputMode="decimal"
                aria-label={`${key === "min" ? "Minimum" : "Maximum"} price`}
                placeholder={key === "min" ? "Min" : "Max"}
                value={filters[key]}
                onChange={(e) =>
                  onChange({ ...filters, [key]: e.target.value })
                }
                className="w-full min-w-0 rounded-chip border border-line bg-white px-2.5 py-2 text-[13px]"
              />
            </div>
          ))}
        </div>
      </FilterSection>

      {rest.map(renderGroup)}
    </div>
  );
}
