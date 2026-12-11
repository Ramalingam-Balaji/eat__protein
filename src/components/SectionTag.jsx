export default function SectionTag({ children, orange = false, lime = false }) {
  const toneClass = orange
    ? "border border-theme-accent-border bg-theme-accent-soft text-theme-accent"
    : lime
    ? "border border-theme-sparkle-border bg-theme-sparkle-soft text-theme-primary"
    : "border border-theme-border/60 bg-theme-surface-alt text-theme-primary";

  return (
    <span
      className={`inline-flex rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider ${toneClass}`}
    >
      {children}
    </span>
  );
}