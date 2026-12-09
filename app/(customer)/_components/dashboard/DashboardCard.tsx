import Link from "next/link";

type Props = {
  title: string;
  action: { label: string; href: string };
  children: React.ReactNode;
  className?: string;
};

export default function DashboardCard({
  title,
  action,
  children,
  className = "",
}: Props) {
  return (
    <section
      className={`rounded-card border border-line bg-white shadow-card ${className}`}
    >
      <header className="flex items-center justify-between border-b border-line px-5 py-4">
        <h2 className="font-slab text-base font-medium text-forest-deep">
          {title}
        </h2>
        <Link
          href={action.href}
          className="rounded-control border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-cream/50"
        >
          {action.label}
        </Link>
      </header>
      {children}
    </section>
  );
}
