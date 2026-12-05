interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}

const base =
  "h-10 min-w-10 cursor-pointer rounded-control border px-3 text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";
const idle = "border-line bg-white text-ink enabled:hover:border-forest";

export default function Pagination({ page, pageCount, onChange }: PaginationProps) {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-11 flex flex-wrap justify-center gap-2">
      <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)} className={`${base} ${idle}`}>
        <span aria-hidden="true">‹ </span>Prev
      </button>
      {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          aria-current={n === page ? "page" : undefined}
          onClick={() => onChange(n)}
          className={`${base} ${n === page ? "border-forest bg-forest text-white" : idle}`}
        >
          {n}
        </button>
      ))}
      <button type="button" disabled={page === pageCount} onClick={() => onChange(page + 1)} className={`${base} ${idle}`}>
        Next<span aria-hidden="true"> ›</span>
      </button>
    </nav>
  );
}
