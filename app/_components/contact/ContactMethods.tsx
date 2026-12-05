import type { ReactNode } from "react";
import { store, isPlaceholder, telHref, mailHref } from "@/lib/store";
import SectionHeading from "../ui/SectionHeading";
import { MailIcon, PhoneIcon, PinIcon } from "lucide-react";

type Method = {
  icon: typeof PhoneIcon;
  title: string;
  text: string;
  value: string;
  href: string | null;
};

const methods: Method[] = [
  {
    icon: PhoneIcon,
    title: "Give Us a Call",
    text: "Have a question or need help with an order? Reach out to our team.",
    value: store.phone,
    href: telHref,
  },
  {
    icon: MailIcon,
    title: "Send Us an Email",
    text: "Send us your questions, product inquiries or general feedback.",
    value: store.email,
    href: mailHref,
  },
  {
    icon: PinIcon,
    title: "Visit Our Store",
    text: "Stop by Village DB Food Mart for everyday essentials and fresh favorites.",
    value: store.street,
    href: null,
  },
];

const pill = "inline-block rounded-chip border px-3 py-1.5 text-xs font-medium";

function Value({
  value,
  href,
}: {
  value: string;
  href: string | null;
}): ReactNode {
  if (isPlaceholder(value)) {
    return (
      <span className={`${pill} border-dashed border-line bg-paper text-muted`}>
        {value}
      </span>
    );
  }
  return href ? (
    <a
      href={href}
      className={`${pill} border-line bg-cream text-forest-deep transition-colors hover:border-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
    >
      {value}
    </a>
  ) : (
    <span className={`${pill} border-line bg-cream text-forest-deep`}>
      {value}
    </span>
  );
}

export default function ContactMethods() {
  return (
    <section className="bg-paper">
      <div className="container-page section-y pb-8 sm:pb-10 lg:pb-12">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Choose the Most Convenient Way to Reach Us."
          description="Our team is ready to help with your questions, orders and inquiries."
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {methods.map(({ icon: Icon, title, text, value, href }) => (
            <li
              key={title}
              className="flex flex-col items-center rounded-card border border-line bg-white p-6 text-center shadow-card"
            >
              <span className="grid size-12 place-items-center rounded-control bg-cream text-forest">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-4 font-slab text-lg font-medium text-forest-deep">
                {title}
              </h3>
              <p className="mt-2 max-w-xs flex-1 text-sm leading-relaxed text-muted">
                {text}
              </p>
              <div className="mt-5">
                <Value value={value} href={href} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
