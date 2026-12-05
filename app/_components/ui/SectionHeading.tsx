import type { ReactNode } from "react";
import { Eyebrow } from "../common/Hero";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: Props) {
  const center = align === "center";
  return (
    <div
      className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <Eyebrow className={center ? "justify-center" : ""}>{eyebrow}</Eyebrow>
      )}
      <h2 className={`heading-section text-balance ${eyebrow ? "mt-4" : ""}`}>
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
