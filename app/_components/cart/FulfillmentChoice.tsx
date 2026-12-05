import { TruckIcon } from "lucide-react";
import { BasketIcon } from "../ui/icons";
import Panel from "../ui/Panel";

const options = [
  {
    value: "pickup",
    title: "Store Pickup",
    text: "Collect your order from the store. Final pickup arrangements will be confirmed by the team.",
    icon: BasketIcon,
  },
  {
    value: "delivery",
    title: "Local Delivery",
    text: "Have your order delivered locally. Delivery availability and any applicable charges will be confirmed by the team.",
    icon: TruckIcon,
  },
];

/** Native radios styled as cards — selection state works with CSS only. */
export default function FulfillmentChoice() {
  return (
    <Panel title="How Would You Like to Receive Your Order?">
      <div
        role="radiogroup"
        aria-label="Order method"
        className="grid gap-4 sm:grid-cols-2"
      >
        {options.map(({ value, title, text, icon: Icon }) => (
          <label
            key={value}
            className="group flex cursor-pointer gap-3 rounded-card border border-line bg-paper p-4 transition-colors hover:border-forest/50 has-[:checked]:border-forest has-[:checked]:bg-mist/40 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-forest"
          >
            <input
              type="radio"
              name="fulfillment"
              value={value}
              defaultChecked={value === "pickup"}
              className="sr-only"
            />
            <span
              aria-hidden
              className="mt-1 grid size-4 shrink-0 place-items-center rounded-full border border-forest/40 bg-white group-has-[:checked]:border-forest"
            >
              <span className="size-2 rounded-full bg-forest opacity-0 group-has-[:checked]:opacity-100" />
            </span>
            <span className="grid size-9 shrink-0 place-items-center rounded-control bg-cream text-forest">
              <Icon className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-forest-deep">
                {title}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-muted">
                {text}
              </span>
            </span>
          </label>
        ))}
      </div>
    </Panel>
  );
}
