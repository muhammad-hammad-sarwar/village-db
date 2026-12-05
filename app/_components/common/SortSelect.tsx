export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name: A to Z" },
] as const;

export type SortValue = (typeof sortOptions)[number]["value"];

interface SortSelectProps {
  value: SortValue;
  onChange: (value: SortValue) => void;
  /** Text shown before the selected option */
  prefix?: string;
}

export default function SortSelect({ value, onChange, prefix = "Sort: " }: SortSelectProps) {
  return (
    <div className="relative">
      <select
        aria-label="Sort products"
        value={value}
        onChange={(e) => onChange(e.target.value as SortValue)}
        className="cursor-pointer appearance-none rounded-control border border-line bg-white py-2.5 pr-10 pl-4 text-[13px] font-medium"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {prefix}
            {option.label}
          </option>
        ))}
      </select>
      <svg viewBox="0 0 12 8" className="pointer-events-none absolute top-1/2 right-4 w-2.5 -translate-y-1/2" aria-hidden="true">
        <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
