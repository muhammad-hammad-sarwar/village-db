type Props = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
};

export default function AuthHeading({
  eyebrow,
  title,
  accent,
  description,
}: Props) {
  return (
    <header className="mb-8">
      <p className="mb-3 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-maroon">
        <span className="h-px w-8 bg-maroon" />
        {eyebrow}
      </p>
      <h1 className="font-slab text-3xl font-medium text-forest-deep">
        {title} <span className="text-maroon">{accent}</span>
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
    </header>
  );
}
