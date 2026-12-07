export default function Eyebrow({
  children,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] ${
        light ? "text-cream" : "text-maroon"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-px w-6 ${light ? "bg-cream/70" : "bg-maroon"}`}
      />
      {children}
    </p>
  );
}
