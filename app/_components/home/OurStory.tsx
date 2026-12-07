import LinkButton from "./LinkButton";
import { StorefrontArt } from "./HomeArt";
import Eyebrow from "../ui/Eyebrow";

export default function OurStory() {
  return (
    <section className="bg-cream section-y">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="mx-auto w-full max-w-md">
          <div className="aspect-[4/5] rounded-panel bg-linear-to-b from-sand to-[#a89466] p-10 shadow-card">
            <StorefrontArt />
          </div>
        </div>

        <div>
          <Eyebrow>Our Story</Eyebrow>
          <h2 className="heading-section mt-5">
            Built on a Dream.{" "}
            <span className="text-maroon">Rooted in Community.</span>
          </h2>
          <p className="mt-5 max-w-md text-[13px] leading-relaxed text-ink/80">
            Village DB Food Mart represents hard work, determination, and the
            pursuit of the American Dream. A neighborhood store built around
            everyday essentials, familiar favorites, and serving its community.
          </p>
          <blockquote className="mt-6 rounded-r-control border-l-2 border-maroon bg-paper px-5 py-4 font-slab text-sm text-forest-deep">
            “Every dream starts somewhere.”
          </blockquote>
          <div className="mt-6">
            <LinkButton href="/about" variant="outline" arrow>
              Our Story
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
