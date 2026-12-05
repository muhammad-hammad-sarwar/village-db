import type { ReactNode } from "react";
import { Eyebrow } from "../_components/common/Hero";

type Props = {
  id?: string;
  eyebrow: string;
  title: string;
  /** Body copy / quote / anything */
  children: ReactNode;
  media: ReactNode;
  mediaSide?: "left" | "right";
  tone?: "paper" | "cream";
};

const tones = { paper: "bg-paper", cream: "bg-cream" } as const;

/** Image + text row. Used by "More Than Just a Store" and "Built on a Dream". */
export default function SplitSection({
  id,
  eyebrow,
  title,
  children,
  media,
  mediaSide = "left",
  tone = "paper",
}: Props) {
  return (
    <section id={id} className={`${tones[tone]} scroll-mt-24`}>
      <div className="container-page section-y grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className={mediaSide === "right" ? "lg:order-2" : ""}>{media}</div>

        <div className="max-w-xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="heading-section mt-4 text-balance">{title}</h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
