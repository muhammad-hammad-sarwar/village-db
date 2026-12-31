import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";

export async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

type FooterLink = { label: string; href: string };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "Snacks & Candy", href: "/shop/snacks-candy" },
      { label: "Groceries", href: "/shop/groceries" },
      { label: "Personal Care", href: "/shop/personal-care" },
      { label: "Baby Essentials", href: "/shop/baby-essentials" },
    ],
  },
  {
    title: "Fresh Food",
    links: [
      { label: "Deli Menu", href: "/shop/fresh-deli" },
      {
        label: "Fresh Meals",
        href: "/shop/fresh-deli?subcategory=Fresh+Meals",
      },
      { label: "Smoothies", href: "/shop/fresh-deli?subcategory=Smoothies" },
      { label: "Milkshakes", href: "/shop/fresh-deli?subcategory=Milkshakes" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "About Us", href: "/about" },
      { label: "FAQs", href: "/contact#faq" },
      { label: "Bulk Orders", href: "/bulk-orders" },
      { label: "Pickup & Delivery", href: "/pickup-delivery" },
    ],
  },
];

const headingCls =
  "text-[10px] font-medium uppercase tracking-[0.22em] text-cream/50";
const linkCls = "text-[13px] text-cream/80 transition-colors hover:text-white";

export default async function Footer() {
  return (
    <footer className="w-full bg-forest-deep font-sans">
      <div className="mx-auto max-w-page px-4 pt-14 xl:px-0 lg:pt-15">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.35fr_1fr_1fr_1fr_1.1fr]">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link
              href="/"
              aria-label="Village DB Food Mart home"
              className="inline-block"
            >
              <Image
                src="/village-db-food-mart-logo-light.svg"
                alt="Village DB Food Mart"
                width={201}
                height={67}
                className="h-11 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-52.5 text-[13px] leading-6 text-cream/70">
              Your neighborhood destination for everyday essentials, favorite
              snacks and freshly prepared food.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className={headingCls}>{col.title}</h3>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Visit us */}
          <div>
            <h3 className={headingCls}>Visit us</h3>
            <address className="mt-5 flex flex-col gap-3.5 text-[13px] not-italic leading-6 text-cream/80">
              <p>
                Store address placeholder
                <br />
                City, State ZIP
              </p>
              <a
                href="tel:0000000000"
                className="transition-colors hover:text-white"
              >
                (000) 000-0000
              </a>
              <p>Store hours placeholder</p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-cream/10 py-6 sm:flex-row sm:items-center sm:justify-between lg:mt-14">
          <p className="text-xs text-cream/60">
            © {await getCurrentYear()} Village DB Food Mart. All rights
            reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-cream/60">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
