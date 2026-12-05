interface CheckboxGroupProps<T extends string> {
  options: { value: T; count?: number }[];
  selected: T[];
  onChange: (selected: T[]) => void;
}

export default function CheckboxGroup<T extends string>({ options, selected, onChange }: CheckboxGroupProps<T>) {
  const toggle = (value: T) =>
    onChange(selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value]);

  return (
    <ul>
      {options.map(({ value, count }) => (
        <li key={value}>
          <label className="flex cursor-pointer items-center gap-3 py-2.5 pl-1 text-sm">
            <input
              type="checkbox"
              checked={selected.includes(value)}
              onChange={() => toggle(value)}
              className="size-4 accent-forest"
            />
            <span className="flex-1">{value}</span>
            {count !== undefined && <span className="pr-1 text-xs text-muted">{count}</span>}
          </label>
        </li>
      ))}
    </ul>
  );
}
