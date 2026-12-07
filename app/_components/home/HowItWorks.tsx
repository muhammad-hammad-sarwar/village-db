import { howItWorksSteps } from "@/lib/home";
import Eyebrow from "../ui/Eyebrow";

export default function HowItWorks() {
  return (
    <section className="bg-paper section-y">
      <div className="container-page">
        <div className="flex flex-col items-center text-center">
          <Eyebrow>How It Works</Eyebrow>
          <h2 className="heading-section mt-5">
            Your Order, <span className="text-maroon">Your Way.</span>
          </h2>
          <p className="mt-3 max-w-md text-[13px] text-muted">
            Our team reviews submitted orders and confirms product availability.
          </p>
        </div>

        <ol className="mx-auto mt-12 grid max-w-4xl gap-8 sm:grid-cols-3">
          {howItWorksSteps.map((s) => (
            <li key={s.step} className="border-t border-line pt-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-maroon">
                {s.step}
              </p>
              <h3 className="mt-3 font-slab text-base font-semibold text-forest-deep">
                {s.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
