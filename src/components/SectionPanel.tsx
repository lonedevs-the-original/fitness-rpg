export function SectionPanel({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`panel rounded-sm ${className}`}>
      <div className="px-5 py-3 hairline-divider border-b border-[var(--border)] flex items-center justify-between">
        <h2 className="text-xs tracking-[0.25em] uppercase text-[var(--text-dim)] font-mono-stat">
          {title}
        </h2>
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}
