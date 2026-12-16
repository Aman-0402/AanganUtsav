/** Decorative gold mandala. Pure SVG, hidden from screen readers. */
export default function Mandala({ className = "", spin = false }: { className?: string; spin?: boolean }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden className={`${spin ? "mandala-spin" : ""} ${className}`} fill="none" stroke="currentColor" strokeWidth="0.8">
      {[92, 70, 48, 26].map((r) => <circle key={r} r={r} strokeDasharray={r === 92 ? "2 4" : undefined} />)}
      {petals.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 -92 C 10 -78, 10 -62, 0 -48 C -10 -62, -10 -78, 0 -92 Z" />
          <path d="M0 -48 C 6 -40, 6 -32, 0 -26 C -6 -32, -6 -40, 0 -48 Z" />
        </g>
      ))}
      <circle r="6" fill="currentColor" />
    </svg>
  );
}
