import CheckoutStep from "../checkout/CheckoutStep";
import { BasketIcon, ClipboardIcon, PhoneIcon } from "../ui/icons";

const steps = [
  {
    title: "Order Review",
    text: "Our team will review the items included in your order and check their availability.",
    icon: ClipboardIcon,
  },
  {
    title: "Confirmation",
    text: "If we need to clarify anything, discuss an unavailable item or confirm arrangements, we'll contact you by phone or SMS.",
    icon: PhoneIcon,
  },
  {
    title: "Store Pickup",
    text: "Your order is collected at the store. Once availability is confirmed, we'll share the pickup details with you.",
    icon: BasketIcon,
  },
];

export default function NextSteps() {
  return (
    <CheckoutStep step={1} title="What Happens Next?">
      <ol className="grid gap-3 sm:grid-cols-3">
        {steps.map(({ title, text, icon: Icon }, i) => (
          <li key={title} className="rounded-card border border-line bg-paper p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-maroon">
              Step {String(i + 1).padStart(2, "0")}
            </p>
            <span className="mt-3 grid size-9 place-items-center rounded-control bg-white text-forest shadow-card">
              <Icon className="size-5" />
            </span>
            <h3 className="mt-3 text-sm font-semibold text-forest-deep">{title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </CheckoutStep>
  );
}