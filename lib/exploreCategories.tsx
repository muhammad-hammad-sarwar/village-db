import { CategoryCardItem } from "@/app/_components/common/CategoryCard";
import ProductArtwork from "@/app/_components/common/ProductArtwork";

export const exploreCategories: CategoryCardItem[] = [
  {
    title: "Chocolates",
    href: "/shop/chocolates",
    background: "from-[#d9b693] to-[#855639]",
    art: <ProductArtwork name="chocolate" className="w-1/2" />,
  },
  {
    title: "Groceries",
    href: "/shop/groceries",
    background: "from-[#ebdfc2] to-[#b5a67f]",
    art: (
      <svg viewBox="0 0 130 90" className="w-[44%]" aria-hidden="true">
        <rect x="5" y="14" width="35" height="68" rx="5" fill="#c94a3d" />
        <rect x="48" y="6" width="35" height="76" rx="5" fill="#e8b84a" />
        <rect x="91" y="6" width="35" height="84" rx="8" fill="#2a5a40" />
        <path
          fill="#f4ebd8"
          d="M9 32h26v25H9zM52 23h26v34H52zM96 28h25v17H96z"
        />
      </svg>
    ),
  },
  {
    title: "Personal Care",
    href: "/shop/personal-care",
    background: "from-[#e6ecdf] to-[#a8ba99]",
    art: (
      <svg viewBox="0 0 110 90" className="w-[38%]" aria-hidden="true">
        <rect x="5" y="19" width="43" height="68" rx="7" fill="#7a9a6a" />
        <rect x="12" y="35" width="29" height="27" rx="2" fill="#f4ebd8" />
        <rect x="76" y="6" width="17" height="11" rx="2" fill="#7a9a6a" />
        <rect x="64" y="10" width="42" height="77" rx="8" fill="#b9c8a9" />
        <circle cx="85" cy="36" r="8" fill="#f4ebd8" />
      </svg>
    ),
  },
  {
    title: "Drinks",
    href: "/shop/drinks",
    background: "from-[#e6dab8] to-[#a89968]",
    art: (
      <svg viewBox="0 0 130 105" className="w-[44%]" aria-hidden="true">
        <rect x="10" y="9" width="33" height="12" rx="2" fill="#4a7896" />
        <rect x="6" y="17" width="43" height="85" rx="8" fill="#bfd5e3" />
        <rect x="10" y="43" width="34" height="26" rx="2" fill="#fff" />
        <path
          d="M18 56q9-6 20 0"
          stroke="#4a7896"
          strokeWidth="2"
          fill="none"
        />
        <rect x="69" y="9" width="59" height="93" rx="4" fill="#c94f6d" />
        <rect x="73" y="1" width="51" height="13" rx="3" fill="#762d35" />
        <circle cx="99" cy="52" r="9" fill="#f5d3db" />
      </svg>
    ),
  },
];
