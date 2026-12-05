/** Faint circle in the top-right corner of a panel. The parent needs `relative isolate overflow-hidden`. */
export default function DecorCircle() {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-20 -right-10 -z-10 size-56 rounded-pill border border-forest/5 bg-radial from-forest/5 to-transparent"
    />
  );
}
