import { BasketIcon, PhoneIcon, SparkIcon } from "@/app/_components/ui/icons";
import SectionHeading from "@/app/_components/ui/SectionHeading";

const items = [
  {
    icon: BasketIcon,
    title: "Everyday Convenience",
    text: "Find a variety of grocery products, snacks and daily essentials in one place.",
  },
  {
    icon: SparkIcon,
    title: "Fresh Favorites",
    text: "Explore deli selections and refreshing drinks alongside your everyday shopping.",
  },
  {
    icon: PhoneIcon,
    title: "Personal Service",
    text: "Our team is here to help with product availability, order questions and shopping arrangements.",
  },
];

export default function ApproachCards() {
  return (
    <section className="bg-cream">
      <div className="container-page section-y">
        <SectionHeading
          eyebrow="Our Approach"
          title="Simple Shopping. A Personal Touch."
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="rounded-card border border-line bg-white p-6 text-center shadow-card"
            >
              <span className="mx-auto grid size-12 place-items-center rounded-control bg-cream text-forest">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-4 font-slab text-lg font-medium text-forest-deep">
                {title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
