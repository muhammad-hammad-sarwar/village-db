import type { ReactNode } from "react";
import type { ProductArt } from "@/types/product";

function chipsBag(bag: string, accent: string) {
  return (
    <>
      <path d="M24 22h72l3 87q0 5-5 5H26q-5 0-5-5z" fill={bag} />
      <circle cx="60" cy="60" r="18" fill="#f4ebd8" />
      <path d="M50 60q10-12 20 0-10 12-20 0z" fill={accent} />
      <path
        d="M41 91h38M47 98h26"
        stroke="#f4ebd8"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  );
}

function candyBox(
  edge: string,
  face: string,
  [a, b, c]: [string, string, string],
) {
  return (
    <>
      <rect x="21" y="28" width="78" height="71" rx="6" fill={edge} />
      <rect x="27" y="35" width="66" height="58" rx="3" fill={face} />
      <circle cx="44" cy="57" r="6.5" fill={a} />
      <circle cx="60" cy="57" r="6.5" fill={b} />
      <circle cx="76" cy="57" r="6.5" fill={c} />
      <circle cx="52" cy="76" r="5" fill={a} />
      <circle cx="68" cy="76" r="5" fill={b} />
      <path
        d="M35 89h50"
        stroke="#f4ebd8"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </>
  );
}

const art: Record<ProductArt, ReactNode> = {
  chocolate: (
    <>
      <rect x="21" y="28" width="78" height="65" rx="5" fill="#5a3822" />
      <rect x="26" y="33" width="68" height="55" rx="2" fill="#8b5a3c" />
      <path
        d="M48 33v55M72 33v55M26 60h68"
        stroke="#5a3822"
        strokeWidth="1.5"
      />
      <rect x="33" y="40" width="26" height="4" rx="2" fill="#f4ebd8" />
    </>
  ),
  chips: chipsBag("#e8b84a", "#c98a2b"),
  candy: candyBox("#c94867", "#e75d7d", ["#f4ebd8", "#e8b84a", "#7a9a6a"]),
  "cheese-chips": chipsBag("#e8894a", "#c96a2b"),
  "sour-candy": candyBox("#7a9a6a", "#a9c499", [
    "#e8b84a",
    "#c94867",
    "#f4ebd8",
  ]),
  gum: (
    <>
      <rect x="21" y="30" width="78" height="66" rx="5" fill="#4a7896" />
      <rect x="26" y="35" width="68" height="56" rx="3" fill="#689ab8" />
      <path d="M35 49h50" stroke="#f4ebd8" strokeWidth="6" />
      <path d="M44 62h32" stroke="#bfd5e3" strokeWidth="2.5" />
      <g fill="#f4ebd8">
        <circle cx="47" cy="77" r="4" />
        <circle cx="60" cy="77" r="4" />
        <circle cx="73" cy="77" r="4" />
      </g>
    </>
  ),
  cookies: (
    <>
      <rect x="21" y="32" width="78" height="65" rx="5" fill="#e8d3a3" />
      <rect x="26" y="37" width="68" height="55" rx="3" fill="#d9b693" />
      <g fill="#5a3822">
        <circle cx="44" cy="58" r="9" />
        <circle cx="64" cy="55" r="9" />
        <circle cx="80" cy="68" r="8" />
        <circle cx="47" cy="78" r="6.5" />
      </g>
    </>
  ),
  water: (
    <>
      <rect x="46" y="18" width="28" height="10" rx="2" fill="#4a7896" />
      <rect x="43" y="26" width="34" height="86" rx="7" fill="#bfd5e3" />
      <rect
        x="46"
        y="48"
        width="28"
        height="27"
        rx="2"
        fill="#fff"
        opacity=".9"
      />
      <path
        d="M52 62q8-6 16 0M49 83h22"
        stroke="#4a7896"
        strokeWidth="2"
        fill="none"
      />
    </>
  ),
  biscuits: (
    <>
      <rect x="21" y="28" width="78" height="65" rx="5" fill="#c98a4b" />
      <rect x="26" y="33" width="68" height="55" rx="3" fill="#e8b979" />
      <g fill="#b9884c">
        <circle cx="42" cy="58" r="9" />
        <circle cx="61" cy="56" r="9" />
        <circle cx="80" cy="59" r="9" />
      </g>
      <path
        d="M34 78h52"
        stroke="#f4ebd8"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
  soap: (
    <>
      <rect x="18" y="38" width="84" height="45" rx="9" fill="#b9c8a9" />
      <rect x="25" y="44" width="70" height="33" rx="6" fill="#d3dfc6" />
      <path
        d="M34 55h52M44 64h32"
        stroke="#94ab83"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="96" cy="42" r="5" fill="#e9efe2" />
    </>
  ),
  diapers: (
    <>
      <rect x="19" y="29" width="82" height="70" rx="8" fill="#f6e0d0" />
      <rect x="25" y="34" width="70" height="58" rx="4" fill="#fff" />
      <path d="M35 53q25-10 50 0v28q-25 7-50 0z" fill="#e8c3a8" />
      <circle cx="60" cy="66" r="3.5" fill="#8c5a5a" />
      <path d="M32 86h56" stroke="#cbaaaa" strokeWidth="2.5" />
    </>
  ),
  handwash: (
    <>
      <rect x="51" y="14" width="18" height="10" rx="1.5" fill="#5c7d4e" />
      <rect x="42" y="21" width="36" height="9" rx="1.5" fill="#7a9a6a" />
      <rect x="39" y="28" width="42" height="84" rx="6" fill="#b9c8a9" />
      <rect
        x="45"
        y="50"
        width="30"
        height="30"
        rx="2"
        fill="#fff"
        opacity=".9"
      />
      <path
        d="M51 66q9-7 18 0M49 91h22"
        stroke="#7a9a6a"
        strokeWidth="2"
        fill="none"
      />
    </>
  ),
  smoothie: (
    <>
      <path d="M60 10v14" stroke="#762d35" strokeWidth="2" />
      <rect x="42" y="18" width="36" height="14" rx="3" fill="#762d35" />
      <path d="M39 28h42l3 80q0 5-5 5H41q-5 0-5-5z" fill="#cc5975" />
      <g fill="#f5d3db">
        <circle cx="51" cy="58" r="5" />
        <circle cx="66" cy="70" r="3.5" />
        <circle cx="57" cy="83" r="3" />
      </g>
      <path
        d="M46 97h28"
        stroke="#f5d3db"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </>
  ),
  sandwich: (
    <>
      <ellipse cx="60" cy="108" rx="42" ry="5" fill="#d8cfba" />
      <path
        d="M18 51C18 3 102 3 102 51l-9 3C91 20 29 20 27 54z"
        fill="#e8c58a"
      />
      <path d="M22 42q10 7 19 0t19 0 19 0 19 0v15H22z" fill="#762d35" />
      <rect x="21" y="56" width="78" height="12" rx="3" fill="#cc4a3d" />
      <rect x="19" y="67" width="82" height="10" rx="4" fill="#7a9a6a" />
      <path d="M17 75h86l-5 26q-1 5-7 5H29q-6 0-7-5z" fill="#e8c58a" />
    </>
  ),
  milk: (
    <>
      <rect x="37" y="20" width="46" height="10" fill="#173d2b" />
      <rect x="34" y="28" width="52" height="86" rx="3" fill="#f4ebd8" />
      <rect x="41" y="46" width="38" height="39" rx="2" fill="#fff" />
      <path
        d="M46 55h28M48 64h24M50 72q10 7 20 0"
        stroke="#173d2b"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
    </>
  ),
};

export default function ProductArtwork({
  name,
  className,
}: {
  name: ProductArt;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {art[name]}
    </svg>
  );
}
