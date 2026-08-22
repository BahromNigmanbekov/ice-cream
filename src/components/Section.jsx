export function Section({ children, className = "", ...rest }) {
  return (
    <section className={`py-24 md:py-32 edge ${className}`} {...rest}>
      {children}
    </section>
  );
}

export function SectionTitle({ children, wide = false, className = "" }) {
  return (
    <h2
      className={`display ${wide ? "display-wide" : "display-tight"} fade-up text-[clamp(2.2rem,7vw,5.5rem)] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Eyebrow({ children }) {
  return (
    <p className="fade-up mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] opacity-50">
      {children}
    </p>
  );
}
