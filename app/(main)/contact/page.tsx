// app/contact/page.tsx
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Hero, { HeroMedia } from "../../_components/common/Hero";
import { ArrowRight } from "../../_components/ui/icons";
import VisitCta from "../about/VisitCta";
import Breadcrumbs from "../../_components/ui/Breadcrumbs";
import ContactMethods from "../../_components/contact/ContactMethods";
import ContactForm from "../../_components/contact/ContactForm";
import FaqAccordion from "../../_components/contact/FaqAccordion";
import StoreVisit from "../../_components/contact/StoreVisit";

export const metadata: Metadata = { title: "Contact Us" };

const faqs = [
  {
    question: "Can I place an order online?",
    answer:
      "Yes. Browse the shop, add your favorites to your cart and place your order online. Our team will review it and follow up to confirm the details.",
  },
  {
    question: "Can I choose between pickup and delivery?",
    answer:
      "Yes. Choose your preferred order method when you order, and our team will confirm the arrangements with you.",
  },
  {
    question: "What happens if an item is unavailable?",
    answer:
      "If something in your order isn't available, our team will get in touch to let you know and help with the next steps.",
  },
  {
    question: "Can I request larger quantities?",
    answer:
      "Yes. Send us a bulk order request with the details and our team will review it.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <Hero
        eyebrow="We're Here to Help"
        title="Have a Question?"
        accent="We'd Love to Hear From You."
        accentInline
        description="Whether you have a question about a product, need help with an order or simply want to get in touch, our team is here to help. Reach out and let us know how we can assist."
        primaryCta={{ label: "Send Us a Message", href: "#contact-form" }}
        secondaryCta={{ label: "Quick Questions", href: "#faq" }}
        media={
          <HeroMedia>
            <Image
              src="/images/contact-shelves.png"
              alt="Shelves stocked at Village DB Food Mart"
              fill
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover"
            />
          </HeroMedia>
        }
      />

      <ContactMethods />
      <ContactForm />

      <FaqAccordion
        id="faq"
        eyebrow="Common Questions"
        title="Quick Questions?"
        description="Find quick answers to some of the most common questions from our customers."
        items={faqs}
        footer={
          <Link
            href="#contact-form"
            className="inline-flex items-center gap-2 rounded-pill border border-line bg-white px-5 py-2.5 text-sm font-semibold text-forest-deep shadow-card transition-colors hover:border-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Have another question? Send us a message
            <ArrowRight className="size-4" />
          </Link>
        }
      />

      <StoreVisit />

      <VisitCta
        eyebrow="Explore More"
        title="Looking for Something in Particular?"
        description="Explore our selection of groceries, snacks, personal care essentials and fresh deli favorites."
        primary={{ label: "Explore Our Products", href: "/shop" }}
        secondary={{ label: "Request a Bulk Order", href: "/bulk-orders" }}
      />
    </>
  );
}
