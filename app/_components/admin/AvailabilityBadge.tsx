export type Availability =
  | "Available"
  | "Temporarily Unavailable"
  | "Unavailable";

const styles: Record<Availability, string> = {
  Available: "bg-line text-forest-deep",
  "Temporarily Unavailable": "bg-mustard/20 text-[#8a6a1c]",
  Unavailable: "bg-maroon/10 text-maroon",
};

export default function AvailabilityBadge({
  status,
}: {
  status: Availability;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles[status]}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}