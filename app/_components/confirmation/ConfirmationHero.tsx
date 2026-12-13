import { CheckIcon } from "lucide-react";
import DecorCircle from "../common/DecorCircle";
import CopyReferenceButton from "./CopyReferenceButton";

export default function ConfirmationHero({ reference }: { reference: string }) {
  return (
    <section className="relative isolate overflow-hidden rounded-panel bg-cream px-6 py-12 text-center sm:px-12 sm:py-14">
      <DecorCircle />
      <span
        aria-hidden
        className="absolute -bottom-16 -left-12 -z-10 size-44 rounded-pill bg-radial from-forest/5 to-transparent"
      />

      <span className="mx-auto grid size-14 place-items-center rounded-full bg-white text-forest-deep shadow-card">
        <CheckIcon className="size-7" aria-hidden />
      </span>

      <p className="mt-5 inline-flex items-center gap-2 rounded-pill bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest-deep">
        <span aria-hidden className="size-1.5 rounded-full bg-forest" />
        Order Submitted
      </p>

      <h1 className="heading-section mx-auto mt-4 max-w-xl text-balance">
        Thank You! We&rsquo;ve Received Your Order.
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
        Your order details have been successfully submitted to Village DB Food
        Mart. Our team will review product availability and contact you to
        confirm the next steps.
      </p>

      <div className="mt-7 inline-flex items-center gap-4 rounded-card bg-white px-5 py-3 text-left shadow-card">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
            Your Order Reference
          </p>
          <p className="mt-0.5 font-slab text-lg font-semibold text-forest-deep">
            {reference}
          </p>
        </div>
        <CopyReferenceButton value={reference} />
      </div>
    </section>
  );
}