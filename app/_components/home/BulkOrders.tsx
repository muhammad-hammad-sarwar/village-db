import LinkButton from "./LinkButton";
import { BulkBagsArt } from "./HomeArt";
import Eyebrow from "../ui/Eyebrow";

export default function BulkOrders() {
  return (
    <section className="bg-forest-deep section-y">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow light>Bulk Orders</Eyebrow>
          <h2 className="heading-section mt-5 !text-white">
            Stock Up on What You Love.
          </h2>
          <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-cream/80">
            Whether you&apos;re buying for a gathering, your household, or your
            business, we&apos;re here to help with larger orders.
          </p>
          <div className="mt-6">
            <LinkButton href="/bulk-orders" variant="cream" arrow>
              Explore Bulk Ordering
            </LinkButton>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm lg:ml-auto lg:mr-0">
          <div className="aspect-[4/5] rounded-panel bg-linear-to-b from-forest-soft to-forest p-8 shadow-panel">
            <BulkBagsArt />
          </div>
        </div>
      </div>
    </section>
  );
}
