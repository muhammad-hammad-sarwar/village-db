import { TruckIcon } from "lucide-react";
import { BasketIcon } from "../ui/icons";

export type OrderMethod = "pickup" | "delivery";

const options = [
  {
    value: "pickup" as const,
    title: "Store Pickup",
    text: "Place your order online and collect it from the store.",
    note: "Our team will contact you to confirm pickup arrangements.",
    icon: BasketIcon,
  },
  {
    value: "delivery" as const,
    title: "Local Delivery",
    text: "Have your order delivered locally.",
    note: "Delivery availability and any applicable charges will be confirmed by our team.",
    icon: TruckIcon,
  },
];

/** Native radios styled as cards. Nothing is pre-selected, so the customer must choose. */
export default function OrderMethodChoice({ error }: { error?: string }) {
  return (
    <div>
      <div
        role="radiogroup"
        aria-label="Order method"
        aria-describedby={error ? "method-error" : undefined}
        className="grid gap-4 sm:grid-cols-2"
      >
        {options.map(({ value, title, text, note, icon: Icon }) => (
          <label
            key={value}
            className="group flex cursor-pointer flex-col rounded-card border border-line bg-paper p-4 transition-colors hover:border-forest/50 has-[:checked]:border-forest has-[:checked]:bg-mist/40 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-forest"
          >
            <input
              id={`method-${value}`}
              type="radio"
              name="method"
              value={value}
              className="sr-only"
            />

            <span className="flex items-start justify-between">
              <span className="grid size-9 place-items-center rounded-control bg-white text-forest shadow-card">
                <Icon className="size-5" />
              </span>
              <span
                aria-hidden
                className="grid size-4 place-items-center rounded-full border border-forest/40 bg-white group-has-[:checked]:border-forest"
              >
                <span className="size-2 rounded-full bg-forest opacity-0 group-has-[:checked]:opacity-100" />
              </span>
            </span>

            <span className="mt-4 block text-sm font-semibold text-forest-deep">
              {title}
            </span>
            <span className="mt-1 block text-xs leading-relaxed text-ink">
              {text}
            </span>

            <span className="mt-3 block border-t border-line pt-3 text-xs leading-relaxed text-muted">
              {note}
            </span>
          </label>
        ))}
      </div>

      {error && (
        <p id="method-error" role="alert" className="mt-2 text-xs font-medium text-maroon">
          {error}
        </p>
      )}
    </div>
  );
}