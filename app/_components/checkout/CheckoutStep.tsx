import type { ReactNode } from "react";

type Props = {
  step: number;
  title: string;
  children: ReactNode;
  className?: string;
};

/** White card with a numbered heading, used for each step of the checkout form. */
export default function CheckoutStep({ step, title, children, className = "" }: Props) {
  const headingId = `checkout-step-${step}`;
  return (
    <section
      aria-labelledby={headingId}
      className={`rounded-card border border-line bg-white p-5 shadow-card sm:p-6 ${className}`}
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="grid size-6 shrink-0 place-items-center rounded-full bg-cream text-xs font-semibold text-forest"
        >
          {step}
        </span>
        <h2
          id={headingId}
          className="font-slab text-lg font-medium text-forest-deep"
        >
          {title}
        </h2>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}