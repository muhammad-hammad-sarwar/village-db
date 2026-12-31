import type { Metadata } from "next";
import LegalDocument, {
  contact,
  type Section,
} from "../_components/legal-document";

export const metadata: Metadata = {
  title: "Terms of Service · Village DB Food Mart",
};

const sections: Section[] = [
  {
    title: "Acceptance of these terms",
    blocks: [
      `By creating an account or placing an order on this website, you agree to these Terms of Service and our Privacy Policy. If you do not agree, please do not use the site. These terms are between you and ${contact.store}.`,
    ],
  },
  {
    title: "Your account",
    blocks: [
      [
        "You must be old enough to form a binding agreement in your country to create an account.",
        "Provide accurate details, especially your name and phone number, so we can reach you about your order.",
        "Keep your password confidential. You are responsible for activity on your account.",
        "Tell us promptly if you think your account has been accessed without permission.",
      ],
    ],
  },
  {
    title: "How pickup orders work",
    blocks: [
      "This website lets you request products for pickup at our store. We do not offer delivery.",
      [
        "Placing an order sends a request to our team. It is not final until we confirm that we are preparing it.",
        "We will update you on your order status in your account (for example Preparing, Ready for Pickup and Picked Up).",
        "Please collect your order within the time stated when it is ready (usually 48 hours). Orders left uncollected may be cancelled and returned to stock.",
        "Bring your order reference when you collect.",
      ],
    ],
  },
  {
    title: "Availability and replacements",
    blocks: [
      "Stock changes quickly and we cannot guarantee every item will be available. If something you ordered is unavailable, we may propose a replacement.",
      "You can accept the replacement, reject it, or ask us to deal with it later. If you do not respond in a reasonable time, we may prepare your order without the affected item.",
    ],
  },
  {
    title: "Prices and payment",
    blocks: [
      [
        "Prices shown on the website are in our local currency and may change without notice.",
        "You pay in store when you collect your order. No payment is taken online.",
        "The final amount is confirmed at pickup and is based on the items you actually receive.",
        "If a price is shown incorrectly, we may correct it and contact you before preparing your order.",
      ],
    ],
  },
  {
    title: "Cancellations, returns and refunds",
    blocks: [
      "You can ask to cancel an order before we have started preparing it by contacting us. Once an order is ready for pickup, we may not be able to cancel it.",
      "Because many of our products are food and perishable goods, we cannot accept returns on them unless they are damaged, spoiled or not as described. Please check your items at pickup and tell us right away if there is a problem. This does not affect your statutory consumer rights.",
    ],
  },
  {
    title: "Wishlist and product requests",
    blocks: [
      "You can save products to your wishlist and ask us to stock items we do not currently carry. Requests are suggestions only. We do not promise to stock any requested product or to notify you of every update.",
    ],
  },
  {
    title: "Acceptable use",
    blocks: [
      "You agree not to:",
      [
        "Provide false information or use another person's identity.",
        "Place orders you do not intend to collect.",
        "Interfere with the site's security or operation, or try to access other people's accounts or data.",
        "Use bots, scrapers or automated tools without our written permission.",
        "Use the website for any unlawful purpose.",
      ],
      "We may limit or suspend accounts that repeatedly place orders without collecting them or that break these rules.",
    ],
  },
  {
    title: "Intellectual property",
    blocks: [
      `The website, its design, logo, text and images belong to ${contact.store} or its licensors and are protected by law. You may use the site for personal, non-commercial purposes only and may not copy or reuse our content without permission.`,
    ],
  },
  {
    title: "Disclaimers and liability",
    blocks: [
      'We work hard to keep the site accurate and available, but it is provided "as is". We do not guarantee it will always be uninterrupted or error-free, and product images and descriptions may differ slightly from the actual item.',
      "To the fullest extent permitted by law, we are not liable for indirect or consequential losses arising from your use of the website. Nothing in these terms excludes liability that cannot be excluded by law, including for your statutory consumer rights.",
      "If you have a food allergy or dietary requirement, always check the product packaging or ask our staff in store.",
    ],
  },
  {
    title: "Suspension and termination",
    blocks: [
      "You may stop using the website and ask us to delete your account at any time. We may suspend or close an account if you breach these terms or if we need to protect the site or other customers.",
    ],
  },
  {
    title: "Changes to these terms",
    blocks: [
      "We may update these terms from time to time. The date at the top shows the latest version. By continuing to use the website after a change, you accept the updated terms.",
    ],
  },
  {
    title: "Governing law",
    blocks: [
      `These terms are governed by the laws of ${contact.jurisdiction}, and any disputes will be handled by the courts of that jurisdiction.`,
    ],
  },
  {
    title: "Contact us",
    blocks: [
      "Questions about these terms? Reach us at:",
      [
        contact.store,
        contact.address,
        `Email: ${contact.email}`,
        `Phone: ${contact.phone}`,
      ],
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Terms of"
      accent="Service."
      updated="December 30, 2026"
      intro="Please read these terms before using Village DB. They explain how our pickup ordering works and what we expect from each other."
      sections={sections}
    />
  );
}
