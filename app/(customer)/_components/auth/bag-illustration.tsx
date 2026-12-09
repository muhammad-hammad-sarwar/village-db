export default function BagIllustration() {
  return (
    <svg viewBox="0 0 200 180" className="h-60 w-auto" aria-hidden="true">
      {/* handle */}
      <path
        d="M65 50 V35 a35 25 0 0 1 70 0 V50"
        fill="none"
        stroke="#102d20"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* bag */}
      <path
        d="M30 50 H170 V150 a8 8 0 0 1 -8 8 H38 a8 8 0 0 1 -8 -8 Z"
        fill="#173d2b"
      />
      {/* items */}
      <rect
        x="48"
        y="62"
        width="24"
        height="62"
        rx="3"
        fill="#e8b84a"
        transform="rotate(-6 60 93)"
      />
      <rect x="86" y="55" width="26" height="70" rx="3" fill="#c94c6b" />
      <circle cx="99" cy="85" r="8" fill="#f4ebd8" />
      <rect x="126" y="62" width="28" height="60" rx="4" fill="#5a3822" />
      {/* strip */}
      <rect
        x="55"
        y="136"
        width="90"
        height="4"
        rx="2"
        fill="#dde6d6"
        opacity="0.6"
      />
    </svg>
  );
}
