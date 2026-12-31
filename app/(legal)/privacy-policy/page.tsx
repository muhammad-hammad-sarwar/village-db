import type { Metadata } from "next";
import LegalDocument, {
  contact,
  type Section,
} from "../_components/legal-document";

export const metadata: Metadata = {
  title: "Privacy Policy · Village DB Food Mart",
};

const sections: Section[] = [
  {
    title: "Who we are",
    blocks: [
      `${contact.store} ("we", "us") runs a neighborhood store and this website, where you can browse products, save favorites and place pickup orders. This policy explains what personal information we collect, why, and the choices you have.`,
    ],
  },
  {
    title: "Information we collect",
    blocks: [
      "We collect only what we need to run your account and fulfil your orders:",
      [
        "Account details: your name, phone number, email address and password. Passwords are stored in hashed form by our authentication provider, so we cannot read them.",
        "Order information: the products you request, quantities, order dates, pickup status and any replacement decisions you make.",
        "Wishlist and requests: products you save and products you ask us to stock.",
        "Messages: communications between you and our team about your orders.",
        "Technical data: browser type, device information, IP address and basic logs, collected automatically to keep the site secure and working.",
      ],
    ],
  },
  {
    title: "Payments",
    blocks: [
      "Orders placed on this website are pickup requests. You pay in store when you collect your order. We do not collect or store payment card details through this website.",
    ],
  },
  {
    title: "How we use your information",
    blocks: [
      [
        "To create and manage your account and sign you in securely.",
        "To receive, prepare and hand over your orders, and to contact you if an item is unavailable or a replacement is suggested.",
        "To send service messages such as order updates and password reset links.",
        "To keep your wishlist and requested products in one place.",
        "To maintain security, prevent fraud and abuse, and fix problems.",
        "To meet our legal and accounting obligations.",
      ],
      "We do not send marketing messages unless you have clearly agreed to receive them.",
    ],
  },
  {
    title: "Who we share it with",
    blocks: [
      "We do not sell your personal information. We share it only with trusted service providers who help us operate the site, and only as needed for that purpose:",
      [
        "Hosting and database providers that store site data and handle sign-in.",
        "Email or SMS delivery providers that send account and order messages.",
        "Professional advisers, regulators or authorities when the law requires it.",
        "A buyer or successor, if our business is ever sold or reorganised.",
      ],
      "These providers are bound to protect your information and may only use it on our instructions.",
    ],
  },
  {
    title: "Cookies",
    blocks: [
      "We use essential cookies to keep you signed in and to keep the site secure. These are required for the site to work. We do not currently use advertising or cross-site tracking cookies. If this changes, we will update this policy and ask for your consent where required.",
    ],
  },
  {
    title: "How long we keep your data",
    blocks: [
      "We keep your account information for as long as your account is active. Order records are kept for a reasonable period afterwards for accounting, dispute handling and legal reasons. When information is no longer needed, we delete or anonymise it.",
    ],
  },
  {
    title: "Security",
    blocks: [
      "We use industry-standard safeguards, including encrypted connections (HTTPS), access controls and hashed passwords. No online service can be completely secure, so please use a strong, unique password and keep it private.",
    ],
  },
  {
    title: "Your rights and choices",
    blocks: [
      "Subject to applicable law, you can:",
      [
        "See the personal information we hold about you.",
        "Correct inaccurate details (you can edit your name and phone number from My Profile).",
        "Ask us to delete your account and associated data.",
        "Object to or ask us to limit certain uses of your information.",
      ],
      `To make a request, contact us at ${contact.email}. We may need to verify your identity first.`,
    ],
  },
  {
    title: "Children",
    blocks: [
      "Our website is not intended for children, and we do not knowingly collect personal information from them. If you believe a child has given us information, please contact us and we will delete it.",
    ],
  },
  {
    title: "Changes to this policy",
    blocks: [
      "We may update this policy from time to time. The date at the top shows when it was last changed. If we make significant changes, we will tell you through the website or by email.",
    ],
  },
  {
    title: "Contact us",
    blocks: [
      "Questions about this policy or your data? Reach us at:",
      [
        contact.store,
        contact.address,
        `Email: ${contact.email}`,
        `Phone: ${contact.phone}`,
      ],
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Privacy"
      accent="Policy."
      updated="December 30, 2026"
      intro="Your privacy matters to us. This policy explains in plain language what we collect when you use Village DB, how we use it and how you stay in control."
      sections={sections}
    />
  );
}
