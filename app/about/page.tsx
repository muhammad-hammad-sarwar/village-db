// app/about/page.tsx
import Image from "next/image";
import type { Metadata } from "next";
import Hero, { HeroMedia } from "../_components/common/Hero";
import SplitSection from "./SplitSection";
import OfferGrid from "./OfferGrid";
import ApproachCards from "./ApproachCards";
import ShoppingWays from "./ShoppingWays";
import VisitCta from "./VisitCta";
export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="Our Story"
        title="A Neighborhood Store"
        accent="With a Story to Tell."
        description="Village DB Food Mart brings together everyday essentials, fresh favorites and the simple convenience of a neighborhood store. Get to know the story, the spirit and the people behind Village DB Food Mart."
        primaryCta={{ label: "Discover Our Story", href: "#story" }}
        secondaryCta={{ label: "Explore Products", href: "/shop" }}
        media={
          <HeroMedia>
            <Image
              src="/images/storefront.png"
              alt="Village DB Food Mart storefront"
              fill
              priority
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover"
            />
          </HeroMedia>
        }
      />

      {/* More Than Just a Store */}
      <SplitSection
        eyebrow="More Than Just a Store"
        title="More Than Just a Place to Shop."
        media={
          <HeroMedia>
            <Image
              src="/images/shopping-bag.png"
              alt="Village DB Food Mart shopping bag"
              fill
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover"
            />
          </HeroMedia>
        }
      >
        <p>
          From everyday groceries and household essentials to favorite snacks
          and fresh deli selections, Village DB Food Mart brings a variety of
          everyday needs together in one convenient place.
        </p>
        <p>
          Whether you&rsquo;re stopping by for a quick snack, picking up
          groceries or planning a larger purchase, our goal is to make your
          shopping experience simple and welcoming.
        </p>
      </SplitSection>

      {/* The Story Behind the Store */}
      <SplitSection
        id="story"
        tone="cream"
        eyebrow="The Story Behind the Store"
        title="Built on a Dream. Rooted in Community."
        media={
          <HeroMedia>
            <Image
              src="/images/founder-placeholder.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover"
            />
            <p className="absolute inset-x-4 bottom-4 rounded-chip bg-paper/90 px-3 py-2 text-xs text-muted">
              Placeholder &mdash; founder photograph to be added
            </p>
          </HeroMedia>
        }
      >
        <p>
          Every business begins somewhere, and for Village DB Food Mart, the
          story is rooted in a journey of ambition, determination and the
          pursuit of the American Dream.
        </p>
        <p>
          Like many people who come to the United States with hopes for a better
          future, the founder set out to build something meaningful through hard
          work and perseverance.
        </p>
        <blockquote className="rounded-card border-l-4 border-maroon bg-paper px-5 py-4 font-slab text-lg text-maroon">
          &ldquo;Every dream starts somewhere.&rdquo;
        </blockquote>
        <p>
          Village DB Food Mart represents a part of that journey: a neighborhood
          business built with the hope of serving everyday customers and
          becoming a familiar part of the community.
        </p>
        <p>
          Today, the store brings together everyday essentials, favorite snacks
          and fresh deli selections under one roof.
        </p>
      </SplitSection>

      <OfferGrid />
      <ApproachCards />
      <ShoppingWays />
      <VisitCta />
    </>
  );
}
