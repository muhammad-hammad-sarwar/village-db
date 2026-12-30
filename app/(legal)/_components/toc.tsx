"use client";

import { useEffect, useState } from "react";

export default function Toc({ titles }: { titles: string[] }) {
  const [active, setActive] = useState("s-1");
  // Only the section count matters to the effect; the caller passes a fresh
  // titles array every render, so depending on it would re-observe needlessly.
  const count = titles.length;

  useEffect(() => {
    const els = Array.from({ length: count }, (_, i) =>
      document.getElementById(`s-${i + 1}`),
    ).filter((el): el is HTMLElement => !!el);

    // A section becomes active when it crosses a band near the top of the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => observer.observe(el));

    // The last section can be too short to reach the band, so pin it at the page bottom
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        setActive(`s-${count}`);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [count]);

  return (
    <ol className="sticky top-8 space-y-1 border-l border-line text-sm">
      {titles.map((title, i) => {
        const id = `s-${i + 1}`;
        const isActive = active === id;
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={() => setActive(id)}
              aria-current={isActive ? "location" : undefined}
              className={`-ml-px block border-l-2 py-1 pl-4 transition ${
                isActive
                  ? "border-forest font-medium text-forest-deep"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {i + 1}. {title}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
