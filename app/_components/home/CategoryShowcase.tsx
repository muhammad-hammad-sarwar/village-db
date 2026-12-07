import Link from "next/link";
import type { ReactNode } from "react";
import type { CategoryTile, CategoryTileArt } from "@/types/home";
import LinkButton from "./LinkButton";
import {
  BabyArt,
  ChocolatesArt,
  FreshArt,
  GroceriesArt,
  PersonalCareArt,
  SnacksArt,
} from "./HomeArt";
import { categoryTiles } from "@/lib/home";
import Eyebrow from "../ui/Eyebrow";

const tones: Record<CategoryTileArt, string> = {
  snacks: "from-[#eaa84f] to-[#d98a3d]",
  chocolates: "from-[#7d4a2c] to-[#4a2c1a]",
  groceries: "from-[#c9b88a] to-[#8a7d57]",
  "personal-care": "from-[#a9c49a] to-[#5e8a5a]",
  baby: "from-[#efc9b3] to-[#c98b72]",
  fresh: "from-[#b9a76e] to-[#7a6a3e]",
};

const arts: Record<CategoryTileArt, ReactNode> = {
  snacks: <SnacksArt />,
  chocolates: <ChocolatesArt />,
  groceries: <GroceriesArt />,
  "personal-care": <PersonalCareArt />,
  baby: <BabyArt />,
  fresh: <FreshArt />,
};

function Tile({ tile, className }: { tile: CategoryTile; className: string }) {
  return (
    <Link
      href={tile.href}
      className={`group relative block overflow-hidden rounded-card bg-linear-to-br ${tones[tile.art]} ${className}`}
    >
      <div className="absolute inset-0 px-8 pb-14 pt-6">{arts[tile.art]}</div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/35 to-transparent"
      />
      <span className="absolute bottom-4 left-5 font-slab text-lg text-white sm:text-xl">
        {tile.label}
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-4 right-4 grid h-8 w-8 place-items-center rounded-full bg-paper text-sm text-forest-deep transition group-hover:translate-x-0.5"
      >
        →
      </span>
    </Link>
  );
}

export default function CategoryShowcase() {
  const [large, ...rest] = categoryTiles;
  const stacked = rest.slice(0, 2);
  const bottom = rest.slice(2, 5);

  return (
    <section className="bg-paper section-y">
      <div className="container-page">
        <div className="grid items-end gap-6 md:grid-cols-2">
          <div>
            <Eyebrow>Explore</Eyebrow>
            <h2 className="heading-section mt-5">
              Explore the <span className="text-maroon">Good Stuff.</span>
            </h2>
          </div>
          <div className="md:max-w-xs">
            <p className="text-[13px] leading-relaxed text-muted">
              Your everyday favorites, all in one place. Browse by category and
              find what you&apos;re looking for.
            </p>
            <div className="mt-4">
              <LinkButton href="/shop" variant="outline" arrow>
                View all categories
              </LinkButton>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <Tile tile={large} className="min-h-[260px] lg:min-h-[330px]" />
          <div className="grid gap-4">
            {stacked.map((t) => (
              <Tile key={t.label} tile={t} className="min-h-[150px]" />
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {bottom.map((t) => (
            <Tile key={t.label} tile={t} className="min-h-[160px]" />
          ))}
        </div>
      </div>
    </section>
  );
}
