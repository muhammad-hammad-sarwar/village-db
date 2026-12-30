import Link from "next/link";
import Toc from "./toc";

export const contact = {
  store: "Village DB Food Mart",
  email: "[support@yourdomain.com]",
  phone: "[(555) 000-0000]",
  address: "[Store address, City, Country]",
  jurisdiction: "[Your Country / Province]",
};

export type Section = { title: string; blocks: (string | string[])[] };

type Props = {
  eyebrow: string;
  title: string;
  accent: string;
  updated: string;
  intro: string;
  sections: Section[];
};

export default function LegalDocument({
  eyebrow,
  title,
  accent,
  updated,
  intro,
  sections,
}: Props) {
  return (
    <div className="mx-auto max-w-5xl">
      <header className="max-w-2xl">
        <p className="mb-3 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-maroon">
          <span className="h-px w-8 bg-maroon" />
          {eyebrow}
        </p>
        <h1 className="heading-section">
          {title} <span className="text-maroon">{accent}</span>
        </h1>
        <p className="mt-3 text-xs text-muted">Last updated: {updated}</p>
        <p className="mt-5 text-sm leading-relaxed text-ink">{intro}</p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[14rem_1fr]">
        {/* Table of contents */}
        <nav aria-label="Contents" className="hidden lg:block">
          <Toc titles={sections.map((s) => s.title)} />
        </nav>

        {/* Body */}
        <article className="min-w-0 space-y-10 rounded-card border border-line bg-white p-6 shadow-card sm:p-10">
          {sections.map((s, i) => (
            <section key={s.title} id={`s-${i + 1}`} className="scroll-mt-8">
              <h2 className="font-slab text-xl font-medium text-forest-deep">
                {i + 1}. {s.title}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink">
                {s.blocks.map((b, j) =>
                  typeof b === "string" ? (
                    <p key={j}>{b}</p>
                  ) : (
                    <ul
                      key={j}
                      className="list-disc space-y-1.5 pl-5 marker:text-forest-soft"
                    >
                      {b.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
