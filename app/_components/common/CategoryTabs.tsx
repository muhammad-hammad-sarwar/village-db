export interface TabItem<T extends string> {
  value: T;
  label: string;
  count?: number;
}

interface CategoryTabsProps<T extends string> {
  items: TabItem<T>[];
  active: T | null;
  onChange: (value: T) => void;
  label?: string;
}

export default function CategoryTabs<T extends string>({
  items,
  active,
  onChange,
  label = "Product categories",
}: CategoryTabsProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none]">
      {items.map((item) => {
        const isActive = item.value === active;
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(item.value)}
            className={`shrink-0 cursor-pointer rounded-pill border px-[1.125rem] py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors ${
              isActive
                ? "border-forest bg-forest text-white"
                : "border-line bg-white text-ink hover:border-forest"
            }`}
          >
            {item.label}
            {item.count !== undefined && <span className="ml-1.5 text-[11px] opacity-70">{item.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
