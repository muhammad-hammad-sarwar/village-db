import type { LucideIcon } from "lucide-react";

type Props = {
  label: string;
  value: string | number;
  note: string;
  /** Optional: the dashboard shows icons, the orders page does not */
  icon?: LucideIcon;
  /** Highlights a card that needs action (maroon edge and number) */
  alert?: boolean;
};

export default function StatCard({ label, value, note, icon: Icon, alert }: Props) {
  return (
    <div
      className={`rounded-card border bg-white p-4 shadow-card ${
        alert ? "border-line border-l-2 border-l-maroon" : "border-line"
      }`}
    >
      <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
        {Icon && <Icon className="size-3.5 shrink-0" aria-hidden="true" />}
        {label}
      </p>
      <p
        className={`mt-3 font-slab text-3xl font-semibold ${
          alert ? "text-maroon" : "text-forest-deep"
        }`}
      >
        {value}
      </p>
      <p className="mt-1 text-xs text-muted">{note}</p>
    </div>
  );
}