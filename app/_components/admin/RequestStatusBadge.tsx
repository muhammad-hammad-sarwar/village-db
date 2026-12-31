import {
  REQUEST_STATUS_LABELS,
  type RequestStatus,
} from "@/types/productRequests";

const styles: Record<RequestStatus, string> = {
  submitted: "bg-line text-muted",
  under_review: "bg-mustard/20 text-[#8a6a1c]",
  added_to_catalog: "bg-mist text-forest-deep",
  not_planned: "bg-maroon/10 text-maroon",
};

export default function RequestStatusBadge({ status }: { status: RequestStatus }) {
  // DB CHECK constraint guarantees one of the four values; the fallback keeps
  // rendering safe if data ever arrives outside the set.
  const cls = styles[status] ?? "bg-line text-muted";
  const label = REQUEST_STATUS_LABELS[status] ?? status;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${cls}`}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
      <span className="whitespace-nowrap">{label}</span>
    </span>
  );
}
