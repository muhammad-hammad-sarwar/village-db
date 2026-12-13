import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  tone: "alert" | "info";
  icon: LucideIcon;
  title: string;
  children: ReactNode;
};

/** "alert": white card with a maroon edge. "info": soft cream card. */
export default function NoteCard({ tone, icon: Icon, title, children }: Props) {
  const alert = tone === "alert";
  return (
    <aside
      className={`flex gap-3 rounded-card p-4 sm:p-5 ${
        alert
          ? "border border-line border-l-4 border-l-maroon bg-white shadow-card"
          : "bg-cream"
      }`}
    >
      <span
        className={`grid size-8 shrink-0 place-items-center ${
          alert
            ? "rounded-full bg-blush text-maroon"
            : "rounded-control bg-white text-forest shadow-card"
        }`}
      >
        <Icon className="size-4" aria-hidden />
      </span>
      <div>
        <h2
          className={`text-sm font-semibold ${
            alert ? "text-maroon" : "text-forest-deep"
          }`}
        >
          {title}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-muted">{children}</p>
      </div>
    </aside>
  );
}