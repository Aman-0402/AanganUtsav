/** Marigold petals drifting down. CSS only, hidden from screen readers, off for reduced motion. */
const PETALS = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37 + 8) % 100}%`,
  size: 10 + ((i * 7) % 12),
  delay: `${-((i * 1.7) % 12)}s`,
  dur: `${9 + ((i * 3) % 8)}s`,
}));

export default function Petals() {
  return (
    <div className="petals pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      {PETALS.map((p, i) => (
        <span key={i} className="petal" style={{ left: p.left, width: p.size, height: p.size * 1.4, animationDelay: p.delay, animationDuration: p.dur }} />
      ))}
    </div>
  );
}
