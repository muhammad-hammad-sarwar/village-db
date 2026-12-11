import type { RequestStatus } from "@/lib/adminRequests";

const styles: Record<RequestStatus, string> = {
  Submitted: "bg-line text-muted",
  "Under Review": "bg-mustard/20 text-[#8a6a1c]",
  "Added to Catalog": "bg-mist text-forest-deep",
  "Not Planned": "bg-maroon/10 text-maroon",
};

export default function RequestStatusBadge({ status }: { status: RequestStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles[status]}`}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
      <span className="whitespace-nowrap">{status}</span>
    </span>
  );
}