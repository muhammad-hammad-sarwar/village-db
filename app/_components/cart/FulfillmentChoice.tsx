import { BasketIcon } from "../ui/icons";
import Panel from "../ui/Panel";

/** Pickup is the only fulfillment option, so no selection is needed. */
export default function FulfillmentChoice() {
  return (
    <Panel title="Order Pickup">
      <div className="flex gap-3 rounded-card border border-line bg-paper p-4">
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-control bg-cream text-forest"
        >
          <BasketIcon className="size-5" />
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-forest-deep">
            Store Pickup Only
          </span>
          <span className="mt-1 block text-xs leading-relaxed text-muted">
            Collect your order from the store. Our team will confirm the final
            pickup arrangements after reviewing your order.
          </span>
        </span>
      </div>
    </Panel>
  );
}
