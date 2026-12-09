import BagIllustration from "./bag-illustration";
import Logo from "./Logo";

export default function BrandPanel() {
  return (
    <aside className="hidden flex-col justify-between bg-linear-to-br from-cream via-sand to-tan p-10 lg:flex xl:p-16">
      <Logo />

      <div className="max-w-md">
        <h2 className="heading-section text-forest-deep!">
          Your Neighborhood Store,{" "}
          <span className="text-maroon">Just a Little Closer.</span>
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-ink">
          Keep track of your favorites, pickup orders, and updates from our
          team.
        </p>
      </div>

      <div className="flex aspect-4/2 items-center justify-center rounded-card bg-linear-to-br from-tan/70 to-cocoa/60 shadow-panel">
        <BagIllustration />
      </div>
    </aside>
  );
}
