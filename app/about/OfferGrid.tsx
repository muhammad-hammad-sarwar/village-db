import Image from "next/image";
import Link from "next/link";
import SectionHeading from "../_components/ui/SectionHeading";
import { ArrowRight } from "../_components/ui/icons";

const categories = [
  {
    title: "Snacks & Candy",
    text: "Chips, candies, chocolates and biscuits.",
    href: "/shop/snacks-candy",
    image: "/images/cat-snacks.png",
    tone: "bg-sand",
  },
  {
    title: "Groceries",
    text: "Everyday grocery essentials and packaged foods.",
    href: "/shop/groceries",
    image: "/images/cat-groceries.png",
    tone: "bg-tan/40",
  },
  {
    title: "Personal Care",
    text: "Bar soaps, hand washes and daily care products.",
    href: "/shop/personal-care",
    image: "/images/cat-personal-care.png",
    tone: "bg-mist",
  },
  {
    title: "Baby Essentials",
    text: "Children's diapers and everyday baby necessities.",
    href: "/shop/baby-essentials",
    image: "/images/cat-baby.png",
    tone: "bg-blush",
  },
  {
    title: "Fresh Deli",
    text: "Sandwiches and prepared meals.",
    href: "/fresh-deli",
    image: "/images/cat-deli.png",
    tone: "bg-sand",
  },
  {
    title: "Drinks & Beverages",
    text: "Milkshakes, smoothies and refreshing drinks.",
    href: "/shop/drinks",
    image: "/images/cat-drinks.png",
    tone: "bg-mist",
  },
];

export default function OfferGrid() {
  return (
    <section className="bg-paper">
      <div className="container-page section-y">
        <SectionHeading
          eyebrow="What We Offer"
          title="Everyday Favorites, All in One Place."
          description="Explore a selection of products for your everyday needs and little cravings."
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <li key={c.title}>
              <Link
                href={c.href}
                className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card transition-shadow hover:shadow-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                <div className={`relative aspect-[16/10] ${c.tone}`}>
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-6"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-slab text-lg font-medium text-forest-deep">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {c.text}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-maroon">
                    Explore
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
