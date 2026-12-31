import type { ComponentType } from "react";

function HeroSvg({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 380 220" className="w-[70%]" aria-hidden="true">
      {children}
    </svg>
  );
}

function SnacksHeroArt() {
  return (
    <svg viewBox="0 0 380 220" className="w-[70%]" aria-hidden="true">
      <path d="M45 8h94l5 190q0 6-7 6H47q-7 0-6-6z" fill="#e8b84a" />
      <circle cx="92" cy="92" r="27" fill="#f4ebd8" />
      <path d="M76 92q16-20 32 0-16 20-32 0z" fill="#c98a2b" />
      <path
        d="M61 156h62M71 168h42"
        stroke="#f4ebd8"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect
        x="6"
        y="133"
        width="42"
        height="74"
        rx="6"
        fill="#e8d3a3"
        transform="rotate(-8 27 170)"
      />
      <circle cx="28" cy="169" r="8" fill="#b9884c" />

      <rect x="160" y="40" width="93" height="144" rx="7" fill="#5a3822" />
      <rect x="168" y="48" width="77" height="128" rx="3" fill="#8b5a3c" />
      <path
        d="M194 48v128M220 48v128M168 112h77"
        stroke="#5a3822"
        strokeWidth="2"
      />
      <rect x="176" y="61" width="36" height="6" rx="3" fill="#f4ebd8" />

      <rect x="268" y="19" width="98" height="165" rx="8" fill="#c94867" />
      <rect x="276" y="27" width="82" height="149" rx="4" fill="#e75d7d" />
      <circle cx="299" cy="81" r="10" fill="#f4ebd8" />
      <circle cx="325" cy="81" r="10" fill="#e8b84a" />
      <circle cx="351" cy="81" r="10" fill="#7a9a6a" />
      <circle cx="311" cy="117" r="8" fill="#f4ebd8" />
      <circle cx="338" cy="117" r="8" fill="#e8b84a" />
      <path
        d="M289 150h58"
        stroke="#f4ebd8"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Rice sack, oil bottle, pasta jar, tin */
function GroceriesHeroArt() {
  return (
    <HeroSvg>
      <path
        d="M30 62q18-12 30-30h48q10 18 28 30l8 136q0 6-8 6H30q-8 0-8-6z"
        fill="#e8d3a3"
      />
      <path
        d="M58 46h52"
        stroke="#b9884c"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="83" cy="126" r="30" fill="#f4ebd8" />
      <path
        d="M83 148v-42M83 122q-18-2-18-16 18 0 18 16zm0 0q18-2 18-16-18 0-18 16zm0 18q-18-2-18-16 18 0 18 16zm0 0q18-2 18-16-18 0-18 16z"
        fill="#c98a2b"
        stroke="#c98a2b"
        strokeWidth="3"
      />

      <rect x="166" y="14" width="26" height="18" rx="4" fill="#5a3822" />
      <path
        d="M169 32h20v24q22 12 22 36v104q0 8-8 8h-48q-8 0-8-8V92q0-24 22-36z"
        fill="#e8b84a"
      />
      <rect x="147" y="112" width="64" height="54" fill="#7a9a6a" />
      <ellipse
        cx="179"
        cy="139"
        rx="10"
        ry="16"
        fill="#f4ebd8"
        transform="rotate(30 179 139)"
      />

      <rect x="232" y="54" width="62" height="16" rx="4" fill="#c94867" />
      <rect x="228" y="70" width="70" height="134" rx="10" fill="#f4ebd8" />
      <path
        d="M241 82v110M252 82v110M263 82v110M274 82v110M285 82v110"
        stroke="#e8b84a"
        strokeWidth="6"
        strokeLinecap="round"
      />

      <rect x="310" y="120" width="60" height="84" rx="5" fill="#c94867" />
      <path d="M310 130h60M310 194h60" stroke="#f4ebd8" strokeWidth="4" />
      <circle cx="340" cy="162" r="18" fill="#e75d7d" />
      <path d="M332 148l8 6 8-6" stroke="#7a9a6a" strokeWidth="5" fill="none" />
    </HeroSvg>
  );
}

/** Pump bottle, tube, cream jar, toothbrush */
function PersonalCareHeroArt() {
  return (
    <HeroSvg>
      <path
        d="M70 44V18h38"
        stroke="#5a3822"
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="54" y="42" width="32" height="22" rx="4" fill="#5a3822" />
      <rect x="24" y="62" width="92" height="142" rx="22" fill="#7a9a6a" />
      <rect x="40" y="102" width="60" height="64" rx="8" fill="#f4ebd8" />
      <path d="M70 114q18 22 0 34-18-12 0-34z" fill="#7a9a6a" />

      <path d="M140 46h72l-12 134h-48z" fill="#e75d7d" />
      <rect x="138" y="36" width="76" height="12" rx="2" fill="#c94867" />
      <rect x="156" y="180" width="40" height="24" rx="4" fill="#f4ebd8" />
      <circle cx="176" cy="104" r="18" fill="#f4ebd8" />

      <rect x="230" y="132" width="80" height="22" rx="6" fill="#b9884c" />
      <rect x="224" y="152" width="92" height="52" rx="14" fill="#e8d3a3" />
      <rect x="244" y="170" width="52" height="7" rx="3.5" fill="#f4ebd8" />

      <rect x="340" y="62" width="12" height="142" rx="6" fill="#e8b84a" />
      <rect x="338" y="18" width="16" height="50" rx="6" fill="#e8b84a" />
      <path
        d="M338 26h-14M338 36h-14M338 46h-14M338 56h-14"
        stroke="#c98a2b"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </HeroSvg>
  );
}

/** Feeding bottle, diaper pack, stacking rings */
function BabyEssentialsHeroArt() {
  return (
    <HeroSvg>
      <path d="M62 46q-2-32 14-32t14 32z" fill="#e8b84a" />
      <rect x="46" y="44" width="60" height="22" rx="5" fill="#c94867" />
      <rect x="42" y="66" width="68" height="138" rx="20" fill="#f4ebd8" />
      <path d="M42 122h68v62q0 20-20 20H62q-20 0-20-20z" fill="#e8d3a3" />
      <path
        d="M88 92h22M94 112h16M88 134h22M94 156h16M88 178h22"
        stroke="#b9884c"
        strokeWidth="4"
      />

      <rect x="138" y="58" width="112" height="146" rx="16" fill="#7a9a6a" />
      <path
        d="M170 58q0-22 24-22t24 22"
        stroke="#7a9a6a"
        strokeWidth="9"
        fill="none"
      />
      <path d="M162 106h64q0 56-32 56t-32-56z" fill="#f4ebd8" />
      <path d="M162 118h16M210 118h16" stroke="#e8b84a" strokeWidth="8" />

      <rect x="310" y="58" width="12" height="136" rx="6" fill="#b9884c" />
      <rect x="270" y="166" width="92" height="26" rx="13" fill="#c94867" />
      <rect x="278" y="140" width="76" height="26" rx="13" fill="#e8b84a" />
      <rect x="286" y="114" width="60" height="26" rx="13" fill="#7a9a6a" />
      <rect x="294" y="88" width="44" height="26" rx="13" fill="#e75d7d" />
      <rect x="266" y="190" width="100" height="14" rx="6" fill="#b9884c" />
    </HeroSvg>
  );
}

/** Cheese wedge, sausage, steak on a board */
function FreshDeliHeroArt() {
  return (
    <HeroSvg>
      <rect x="10" y="184" width="340" height="20" rx="8" fill="#b9884c" />
      <circle
        cx="363"
        cy="194"
        r="10"
        fill="none"
        stroke="#b9884c"
        strokeWidth="6"
      />

      <path d="M24 122l104-58v58z" fill="#f2cf72" />
      <rect x="24" y="122" width="104" height="62" fill="#e8b84a" />
      <circle cx="52" cy="150" r="9" fill="#c98a2b" />
      <circle cx="94" cy="168" r="7" fill="#c98a2b" />
      <circle cx="104" cy="138" r="5" fill="#c98a2b" />

      <rect x="144" y="48" width="48" height="136" rx="24" fill="#8b5a3c" />
      <path
        d="M168 48V28M160 30h16"
        stroke="#5a3822"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M146 80l44 18M146 116l44 18M146 150l40 16"
        stroke="#e8d3a3"
        strokeWidth="4"
      />

      <path
        d="M214 134q0-54 62-54 58 0 58 50 0 30-26 30-18 0-28 14-12 12-34 8-32-8-32-48z"
        fill="#c94867"
        stroke="#f4ebd8"
        strokeWidth="9"
      />
      <circle cx="262" cy="126" r="15" fill="#f4ebd8" />
      <circle cx="262" cy="126" r="7" fill="#e75d7d" />
      <path
        d="M286 108q18 6 20 24"
        stroke="#e75d7d"
        strokeWidth="7"
        fill="none"
        strokeLinecap="round"
      />
    </HeroSvg>
  );
}

/** Keys must match the keys in categoryPages. */
export const categoryHeroArt: Record<string, ComponentType> = {
  "snacks-candy": SnacksHeroArt,
  groceries: GroceriesHeroArt,
  "personal-care": PersonalCareHeroArt,
  "baby-essentials": BabyEssentialsHeroArt,
  "fresh-deli": FreshDeliHeroArt,
};
