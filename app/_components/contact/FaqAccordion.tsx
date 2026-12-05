import type { ReactNode } from "react";
import SectionHeading from "../ui/SectionHeading";
import { ChevronDown } from "lucide-react";

export type FaqItem = { question: string; answer: ReactNode };

type Props = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: FaqItem[];
  /** Optional pill/link shown under the list */
  footer?: ReactNode;
  tone?: "paper" | "cream";
};

const tones = { paper: "bg-paper", cream: "bg-cream" } as const;

/** Native <details> — keyboard accessible, no client JS needed. */
export default function FaqAccordion({
  id,
  eyebrow,
  title,
  description,
  items,
  footer,
  tone = "cream",
}: Props) {
  return (
    <section id={id} className={`${tones[tone]} scroll-mt-24`}>
      <div className="container-page section-y">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {items.map((item) => (
            <details
              key={item.question}
              className="group rounded-card border border-line bg-white shadow-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card px-5 py-4 text-sm font-semibold text-forest-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown className="size-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-5 text-sm leading-relaxed text-muted">
                {item.answer}
              </div>
            </details>
          ))}
        </div>

        {footer && <div className="mt-8 flex justify-center">{footer}</div>}
      </div>
    </section>
  );
}
