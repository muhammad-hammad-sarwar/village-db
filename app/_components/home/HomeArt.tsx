/**
 * Flat placeholder illustrations for the homepage.
 * Replace any of these with real photography later.
 */
const C = {
  forest: "#173d2b",
  forestDeep: "#102d20",
  forestSoft: "#2a5a40",
  maroon: "#762d35",
  cocoa: "#5a3822",
  sand: "#e8d3a3",
  tan: "#c9a874",
  mustard: "#e8b84a",
  cream: "#f4ebd8",
  paper: "#faf8f2",
  red: "#c8452f",
  pink: "#c94a6b",
  orange: "#e0663a",
  green: "#6f9a5a",
};

function Svg({
  viewBox,
  children,
}: {
  viewBox: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full"
    >
      {children}
    </svg>
  );
}

export function HeroBagArt() {
  return (
    <Svg viewBox="0 0 300 300">
      <ellipse cx="150" cy="285" rx="100" ry="8" fill="#000" opacity=".12" />
      {/* items poking out */}
      <rect x="150" y="40" width="62" height="95" rx="6" fill={C.mustard} />
      <circle cx="181" cy="78" r="14" fill={C.paper} />
      <circle cx="181" cy="78" r="6" fill={C.tan} />
      <rect x="108" y="55" width="26" height="85" rx="5" fill={C.maroon} />
      <rect x="114" y="44" width="14" height="14" rx="3" fill={C.cocoa} />
      <rect
        x="62"
        y="84"
        width="50"
        height="38"
        rx="4"
        fill={C.cocoa}
        transform="rotate(-18 87 103)"
      />
      <rect
        x="214"
        y="72"
        width="42"
        height="42"
        rx="4"
        fill={C.sand}
        transform="rotate(14 235 93)"
      />
      {/* handle */}
      <path
        d="M95 140 C95 90 205 90 205 140"
        fill="none"
        stroke={C.tan}
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* bag */}
      <rect x="62" y="130" width="176" height="150" rx="14" fill={C.forest} />
      <rect x="62" y="196" width="176" height="14" fill={C.maroon} />
      <rect x="62" y="210" width="176" height="10" fill={C.green} opacity=".8" />
      <circle cx="214" cy="256" r="14" fill={C.red} />
      <circle cx="244" cy="262" r="10" fill={C.mustard} />
    </Svg>
  );
}

export function MiniChocolateArt() {
  return (
    <Svg viewBox="0 0 120 120">
      <rect x="20" y="28" width="80" height="64" rx="8" fill={C.cocoa} />
      <rect x="27" y="35" width="66" height="50" rx="4" fill="#7a4d31" />
      <path d="M60 35v50M27 60h66" stroke={C.cocoa} strokeWidth="3" />
      <rect x="32" y="40" width="22" height="5" rx="2" fill={C.cream} opacity=".8" />
    </Svg>
  );
}

export function SnacksArt() {
  return (
    <Svg viewBox="0 0 240 150">
      <rect x="40" y="38" width="52" height="102" rx="6" fill={C.orange} />
      <rect x="48" y="62" width="36" height="8" rx="3" fill={C.paper} />
      <rect x="100" y="14" width="62" height="126" rx="8" fill={C.pink} />
      <ellipse cx="131" cy="66" rx="18" ry="12" fill={C.paper} />
      <circle cx="131" cy="66" r="6" fill={C.pink} />
      <rect x="172" y="48" width="34" height="92" rx="6" fill={C.mustard} />
    </Svg>
  );
}

export function ChocolatesArt() {
  return (
    <Svg viewBox="0 0 200 120">
      <rect x="40" y="16" width="120" height="88" rx="10" fill="#2e1a10" />
      <rect x="48" y="24" width="104" height="72" rx="6" fill="#6b4128" />
      <path d="M74 24v72M100 24v72M126 24v72M48 48h104M48 72h104" stroke="#2e1a10" strokeWidth="3" />
    </Svg>
  );
}

export function GroceriesArt() {
  return (
    <Svg viewBox="0 0 220 130">
      <rect x="22" y="40" width="40" height="84" rx="5" fill={C.red} />
      <rect x="28" y="62" width="28" height="24" rx="3" fill={C.paper} />
      <rect x="70" y="22" width="40" height="102" rx="5" fill={C.mustard} />
      <rect x="76" y="56" width="28" height="26" rx="3" fill={C.paper} />
      <rect x="118" y="46" width="34" height="78" rx="5" fill={C.tan} />
      <rect x="160" y="28" width="36" height="96" rx="5" fill={C.forest} />
      <rect x="166" y="22" width="24" height="10" rx="3" fill={C.forestDeep} />
    </Svg>
  );
}

export function PersonalCareArt() {
  return (
    <Svg viewBox="0 0 200 130">
      <rect x="52" y="40" width="46" height="84" rx="8" fill={C.forest} />
      <rect x="60" y="64" width="30" height="26" rx="3" fill={C.paper} />
      <rect x="118" y="22" width="34" height="102" rx="8" fill={C.forestSoft} />
      <rect x="124" y="10" width="22" height="14" rx="3" fill={C.forestDeep} />
      <rect x="125" y="60" width="20" height="20" rx="3" fill={C.paper} />
    </Svg>
  );
}

export function BabyArt() {
  return (
    <Svg viewBox="0 0 200 130">
      <rect x="36" y="28" width="128" height="78" rx="12" fill={C.cream} />
      <rect x="44" y="36" width="112" height="62" rx="8" fill={C.paper} />
      <circle cx="100" cy="67" r="16" fill={C.tan} />
      <circle cx="94" cy="64" r="2.5" fill={C.cocoa} />
      <circle cx="106" cy="64" r="2.5" fill={C.cocoa} />
      <path d="M93 72q7 6 14 0" stroke={C.cocoa} strokeWidth="2" fill="none" strokeLinecap="round" />
    </Svg>
  );
}

export function FreshArt() {
  return (
    <Svg viewBox="0 0 200 130">
      <rect x="30" y="52" width="86" height="62" rx="6" fill={C.cream} />
      <rect x="30" y="68" width="86" height="9" fill={C.green} />
      <rect x="30" y="77" width="86" height="9" fill={C.red} />
      <rect x="30" y="86" width="86" height="9" fill={C.mustard} />
      <rect x="134" y="26" width="34" height="88" rx="8" fill={C.pink} />
      <rect x="140" y="16" width="22" height="14" rx="3" fill={C.maroon} />
      <rect x="140" y="58" width="22" height="20" rx="3" fill={C.paper} opacity=".8" />
    </Svg>
  );
}

export function SandwichArt() {
  return (
    <Svg viewBox="0 0 400 240">
      <ellipse cx="200" cy="214" rx="150" ry="12" fill="#000" opacity=".12" />
      {/* bottom bun */}
      <path d="M70 170h260v14a22 22 0 0 1-22 22H92a22 22 0 0 1-22-22z" fill={C.sand} />
      {/* fillings */}
      <rect x="66" y="148" width="268" height="24" rx="10" fill={C.green} />
      <rect x="62" y="130" width="276" height="22" rx="8" fill={C.red} />
      <rect x="70" y="116" width="260" height="18" rx="8" fill={C.maroon} />
      {/* top bun */}
      <path d="M62 118C62 54 130 28 200 28s138 26 138 90z" fill={C.tan} />
      <path d="M62 118C62 74 100 50 140 44" stroke={C.sand} strokeWidth="6" fill="none" opacity=".5" strokeLinecap="round" />
      {[[130, 70], [180, 56], [230, 64], [275, 84], [100, 92]].map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="5" ry="2.5" fill={C.cream} />
      ))}
    </Svg>
  );
}

export function StorefrontArt() {
  return (
    <Svg viewBox="0 0 220 300">
      {/* open sign */}
      <rect x="86" y="14" width="48" height="22" rx="4" fill={C.paper} />
      <text x="110" y="29" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.forestDeep} letterSpacing="1">
        OPEN
      </text>
      {/* building */}
      <rect x="30" y="60" width="160" height="230" rx="4" fill={C.forest} />
      <rect x="44" y="72" width="132" height="44" rx="3" fill={C.forestDeep} />
      <text x="110" y="97" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.paper} letterSpacing="1">
        VILLAGE DB
      </text>
      <text x="110" y="109" textAnchor="middle" fontSize="6" fill={C.paper} letterSpacing="2">
        FOOD MART
      </text>
      {/* awning */}
      <path d="M22 122h176l-12 30H34z" fill={C.maroon} />
      <path d="M34 152q8 10 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0" fill={C.maroon} />
      {/* windows + door */}
      <rect x="44" y="172" width="56" height="70" fill={C.cream} />
      <path d="M72 172v70M44 207h56" stroke={C.forest} strokeWidth="3" />
      <rect x="52" y="212" width="12" height="20" fill={C.red} />
      <rect x="78" y="212" width="12" height="20" fill={C.mustard} />
      <rect x="116" y="172" width="60" height="118" fill={C.forestSoft} />
      <rect x="124" y="180" width="44" height="60" fill={C.cream} />
      <circle cx="166" cy="250" r="3" fill={C.mustard} />
    </Svg>
  );
}

export function BulkBagsArt() {
  return (
    <Svg viewBox="0 0 280 320">
      {/* back dark bag */}
      <path d="M170 60a32 32 0 0 1 64 0" fill="none" stroke={C.forestDeep} strokeWidth="7" strokeLinecap="round" />
      <rect x="150" y="60" width="100" height="230" rx="8" fill={C.forestDeep} />
      <rect x="168" y="96" width="30" height="62" rx="4" fill={C.pink} transform="rotate(8 183 127)" />
      <circle cx="226" cy="168" r="22" fill={C.maroon} />
      <rect x="168" y="214" width="62" height="6" rx="3" fill={C.forestSoft} />
      {/* front cream bag */}
      <path d="M62 90a38 38 0 0 1 76 0" fill="none" stroke={C.cream} strokeWidth="8" strokeLinecap="round" />
      <rect x="34" y="92" width="130" height="198" rx="8" fill={C.cream} />
      <rect x="54" y="122" width="90" height="6" rx="3" fill={C.tan} />
      <rect x="54" y="136" width="62" height="6" rx="3" fill={C.tan} />
      <rect x="66" y="176" width="50" height="76" rx="5" fill={C.mustard} transform="rotate(6 91 214)" />
    </Svg>
  );
}
