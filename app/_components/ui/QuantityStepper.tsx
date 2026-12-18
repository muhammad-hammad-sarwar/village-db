import { MinusIcon, PlusIcon } from "lucide-react";

type Props = {
  value: number;
  /** Product name, used for screen-reader labels */
  label: string;
  min?: number;
  max?: number;
  className?: string;
  onIncrement?: () => void;
  onDecrement?: () => void;
};

const btn =
  "grid size-8 place-items-center rounded-pill text-forest-deep transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-forest";

/** − 2 + control. Controlled version with onIncrement/onDecrement handlers. */
export default function QuantityStepper({
  value,
  label,
  min = 1,
  max = 99,
  className = "",
  onIncrement,
  onDecrement,
}: Props) {
  return (
    <div
      role="group"
      aria-label={`Quantity for ${label}`}
      className={`inline-flex items-center rounded-pill border border-line bg-cream/60 p-0.5 ${className}`}
    >
      <button
        type="button"
        onClick={onDecrement}
        className={btn}
        aria-label={`Decrease quantity of ${label}`}
        disabled={value <= min}
      >
        <MinusIcon className="size-3.5" />
      </button>
      <span className="min-w-8 text-center text-sm font-semibold tabular-nums text-forest-deep">
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        className={btn}
        aria-label={`Increase quantity of ${label}`}
        disabled={value >= max}
      >
        <PlusIcon className="size-3.5" />
      </button>
    </div>
  );
}