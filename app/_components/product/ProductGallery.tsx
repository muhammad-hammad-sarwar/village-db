import Image from "next/image";
import type { ProductImage } from "@/types/product";
import { Icon } from "./Icon";

/** Static for now: first image is the hero, thumbnails are display only. */
export default function ProductGallery({ images }: { images: ProductImage[] }) {
  const [hero, ...rest] = images;
  if (!hero) return null;

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-panel bg-linear-to-br from-paper to-cream">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          sizes="(min-width: 1024px) 590px, 100vw"
          className="object-contain p-8"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-paper text-forest-deep shadow-card"
        >
          <Icon name="zoom" className="h-[18px] w-[18px]" />
        </span>
      </div>

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-3 gap-3">
          {[hero, ...rest].map((img, i) => (
            <li
              key={img.src}
              className={`relative aspect-square overflow-hidden rounded-card border-2 bg-linear-to-br from-paper to-cream ${
                i === 0 ? "border-forest" : "border-transparent"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 190px, 33vw"
                className="object-contain p-3"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
