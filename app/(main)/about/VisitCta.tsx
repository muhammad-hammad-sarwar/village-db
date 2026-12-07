import Link from "next/link";
import { ArrowRight } from "../_components/ui/icons";
type Props = {
  eyebrow?: string;
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export default function VisitCta({
  eyebrow = "Visit Us",
  title = "Come In, Explore and Make Yourself at Home.",
  description = "Whether you're shopping for everyday essentials or stopping by for a fresh favorite, we'd love to welcome you to Village DB Food Mart.",
  primary = { label: "Explore Our Store", href: "/shop" },
  secondary = { label: "Get to Know Our Products", href: "/shop" },
}: Props) {
  return (
    <section className="bg-forest">
      <div className="container-page section-y text-center">
        <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-sand">
          <span aria-hidden className="h-px w-6 bg-sand" />
          {eyebrow}
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl text-balance font-slab text-3xl font-medium leading-tight tracking-tight text-paper sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-paper/75">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={primary.href}
            className="inline-flex items-center gap-2 rounded-pill bg-cream px-6 py-3 text-sm font-semibold text-forest-deep transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          >
            {primary.label}
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href={secondary.href}
            className="inline-flex items-center rounded-pill border border-paper/40 px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          >
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
