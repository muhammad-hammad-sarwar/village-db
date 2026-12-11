import type { ReactNode } from "react";
import { Bell, Search } from "lucide-react";

type Props = {
  title: string;
  /** e.g. ["Dashboard", "Overview"] */
  crumbs: string[];
  user: { name: string; role: string };
  searchPlaceholder?: string;
  /** Replaces the search box and bell (e.g. Cancel / Save buttons on edit pages) */
  actions?: ReactNode;
};

export default function AdminTopbar({
  title,
  crumbs,
  user,
  searchPlaceholder = "Search orders, products, customers...",
  actions,
}: Props) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="flex items-center justify-between gap-4 border-b border-line bg-white px-4 py-4 sm:px-8">
      <div className="min-w-0">
        <h2 className="truncate font-slab text-lg font-semibold text-forest-deep">
          {title}
        </h2>
        <p className="mt-0.5 truncate text-[11px] text-muted">
          {crumbs.join(" / ")}
        </p>
      </div>

      <div className="flex items-center gap-4">
        {actions ? (
          <div className="flex items-center gap-3">{actions}</div>
        ) : (
          <>
            <label className="relative hidden md:block">
              <span className="sr-only">{searchPlaceholder}</span>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder={searchPlaceholder}
                className="w-72 rounded-control border border-line bg-paper py-2.5 pr-4 pl-9 text-[13px] text-ink outline-none transition placeholder:text-muted/70 focus:border-forest focus:ring-2 focus:ring-forest/10"
              />
            </label>

            <button
              type="button"
              aria-label="Notifications"
              className="relative cursor-pointer rounded-control p-2 text-forest-deep transition hover:bg-paper"
            >
              <Bell className="size-[18px]" aria-hidden="true" />
              <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-maroon" />
            </button>
          </>
        )}

        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-full bg-forest text-xs font-semibold text-white"
          >
            {initials}
          </span>
          <div className="hidden leading-tight sm:block">
            <p className="text-[13px] font-semibold text-forest-deep">{user.name}</p>
            <p className="text-[11px] text-muted">{user.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}