import Link from "next/link";
import { store, directionsHref } from "@/lib/store";
import SectionHeading from "../ui/SectionHeading";
import { ClockIcon, Map, PinIcon } from "lucide-react";

export default function StoreVisit() {
  const btn =
    "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-pill px-6 py-3 text-sm font-semibold text-paper";

  return (
    <section className="bg-paper">
      <div className="container-page section-y">
        <SectionHeading
          eyebrow="Visit Us"
          title="Come Visit Village DB Food Mart."
          description="Stop by for everyday essentials, favorite snacks and fresh deli selections."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {/* Store card */}
          <div className="rounded-card border border-line bg-white p-6 shadow-card lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-control bg-cream text-forest">
                <PinIcon className="size-5" />
              </span>
              <h3 className="font-slab text-lg font-medium text-forest-deep">
                Store Location
              </h3>
            </div>

            <p className="mt-5 border-b border-line pb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Village DB · Food Mart
            </p>

            <ul className="mt-4 space-y-3 text-sm text-ink">
              <li className="flex gap-3">
                <PinIcon className="mt-0.5 size-4 shrink-0 text-forest" />
                <span>
                  {store.street}
                  <br />
                  {store.cityStateZip}
                </span>
              </li>
              <li className="flex gap-3">
                <ClockIcon className="mt-0.5 size-4 shrink-0 text-forest" />
                <span>{store.hours}</span>
              </li>
            </ul>

            {directionsHref ? (
              <Link
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} bg-forest transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
              >
                <Map className="size-4" />
                Get Directions
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className={`${btn} cursor-not-allowed bg-forest/50`}
              >
                <Map className="size-4" />
                Get Directions
              </button>
            )}
          </div>

          {/* Map placeholder — swap for an <iframe> / map component when the address is verified */}
          <div className="grid min-h-72 place-items-center rounded-card border border-line bg-mist/50 p-8 text-center lg:col-span-3">
            <div className="max-w-xs">
              <span className="mx-auto grid size-12 place-items-center rounded-full bg-forest text-paper">
                <PinIcon className="size-6" />
              </span>
              <p className="mt-4 font-slab text-lg font-medium text-forest-deep">
                {store.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Interactive map will appear here once the verified store address
                is provided.
              </p>
              <span className="mt-4 inline-block rounded-chip border border-line bg-paper px-3 py-1.5 text-xs text-muted">
                Map integration pending
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
