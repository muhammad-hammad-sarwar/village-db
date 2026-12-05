import type { ReactNode } from "react";

type Props = {
  title: string;
  /** Right side of the header (counts, buttons) */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Remove body padding, e.g. for lists with their own dividers */
  flush?: boolean;
};

/** White card with a titled header — used for cart items, delivery choice, order summary. */
export default function Panel({
  title,
  action,
  children,
  className = "",
  flush,
}: Props) {
  return (
    <section
      className={`rounded-card border border-line bg-white shadow-card ${className}`}
    >
      <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
        <h2 className="font-slab text-base font-medium text-forest-deep">
          {title}
        </h2>
        {action}
      </header>
      <div className={flush ? "" : "p-5"}>{children}</div>
    </section>
  );
}
