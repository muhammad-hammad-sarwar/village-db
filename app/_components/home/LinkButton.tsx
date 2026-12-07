import Link from "next/link";

const variants = {
  primary: "bg-forest text-white hover:bg-forest-deep",
  outline: "border border-forest/25 text-forest-deep hover:border-forest",
  cream: "bg-cream text-forest-deep hover:bg-white",
  outlineLight: "border border-white/30 text-white hover:border-white",
} as const;

export default function LinkButton({
  href,
  children,
  variant = "primary",
  arrow = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  arrow?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 rounded-pill px-5 py-3 text-xs font-semibold transition ${variants[variant]}`}
    >
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </Link>
  );
}
