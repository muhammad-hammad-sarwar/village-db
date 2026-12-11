export type OrderStatus =
  | "New"
  | "Under Review"
  | "Awaiting Response"
  | "Preparing"
  | "Ready for Pickup"
  | "Completed"
  | "Cancelled"
  // Short labels used by the dashboard's recent-orders table
  | "Awaiting"
  | "Ready";

const styles: Record<OrderStatus, string> = {
  New: "bg-line text-muted",
  "Under Review": "bg-cream text-forest-soft",
  "Awaiting Response": "bg-maroon/10 text-maroon",
  Preparing: "bg-mustard/20 text-[#8a6a1c]",
  "Ready for Pickup": "bg-mist text-forest-soft",
  Completed: "bg-line text-muted",
  Cancelled: "bg-line text-muted",
  Awaiting: "bg-maroon/10 text-maroon",
  Ready: "bg-mist text-forest-soft",
};

export default function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles[status]}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}