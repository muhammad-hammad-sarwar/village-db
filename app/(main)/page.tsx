import { Suspense } from "react";
import type { Metadata } from "next";
import Hero from "../_components/home/Hero";
import MarqueeStrip from "../_components/home/MarqueeStrip";
import CategoryShowcase from "../_components/home/CategoryShowcase";
import PopularPicks from "../_components/home/PopularPicks";
import FreshBanner from "../_components/home/FreshBanner";
import OurStory from "../_components/home/OurStory";
import BulkOrders from "../_components/home/BulkOrders";
import HowItWorks from "../_components/home/HowItWorks";
import { homeSeo, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  // "absolute" skips the "%s | Village DB Food Mart" template from layout.tsx
  title: { absolute: homeSeo.title },
  description: homeSeo.description,
  keywords: homeSeo.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: homeSeo.title,
    description: homeSeo.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: homeSeo.title,
    description: homeSeo.description,
  },
};

// TODO: add address, telephone and openingHours once the real store details
// replace the footer placeholders. Google uses them for local results.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GroceryStore",
  name: siteConfig.name,
  url: siteConfig.url,
  description: homeSeo.description,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <MarqueeStrip />
      <CategoryShowcase />
      {/* PopularPicks fetches from Supabase (cookies-backed); the Suspense
          boundary keeps the rest of the homepage statically prerenderable. */}
      <Suspense fallback={null}>
        <PopularPicks />
      </Suspense>
      <FreshBanner />
      <OurStory />
      <BulkOrders />
      <HowItWorks />
    </>
  );
}
