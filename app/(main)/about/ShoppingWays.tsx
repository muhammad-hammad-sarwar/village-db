import Link from "next/link";
import SectionHeading from "../_components/ui/SectionHeading";
import {
  ArrowRight,
  SearchIcon,
  TruckIcon,
  ClipboardIcon,
} from "../_components/ui/icons";

const ways = [
  {
    icon: SearchIcon,
    title: "Shop Online",
    text: "Browse our selection of everyday essentials and add your favorites to your cart.",
    cta: "Shop All",
    href: "/shop",
  },
  {
    icon: TruckIcon,
    title: "Pickup or Delivery",
    text: "Choose your preferred order method and let our team confirm the arrangements.",
    cta: "Start Shopping",
    href: "/pickup-delivery",
  },
  {
    icon: ClipboardIcon,
    title: "Bulk Order Requests",
    text: "Need larger quantities? Send us a request and our team will review the details.",
    cta: "Explore Bulk Orders",
    href: "/bulk-orders",
  },
];

export default function ShoppingWays() {
  return (
    <section className="bg-paper">
      <div className="container-page section-y">
        <SectionHeading
          eyebrow="Shopping Your Way"
          title="Shop the Way That Works for You."
          description="Whether you prefer browsing in store or ordering online, we make it easy."
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {ways.map(({ icon: Icon, title, text, cta, href }) => (
            <li
              key={title}
              className="flex flex-col rounded-card border border-line bg-white p-6 shadow-card"
            >
              <span className="grid size-11 place-items-center rounded-control bg-cream text-forest">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 font-slab text-lg font-medium text-forest-deep">
                {title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {text}
              </p>
              <div className="mt-5 border-t border-line pt-4">
                <Link
                  href={href}
                  className="group inline-flex items-center gap-1.5 rounded-chip text-sm font-semibold text-maroon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                >
                  {cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
