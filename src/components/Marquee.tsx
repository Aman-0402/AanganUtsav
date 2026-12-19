/** Slow looping ribbon of words. Pure CSS, paused for reduced motion and on hover. */
export default function Marquee({ items, label = "Functions we host" }: { items: string[]; label?: string }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap font-display text-3xl text-mist/80 md:text-5xl">
          {t}<span className="text-gold" aria-hidden>✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden border-y border-white/10 py-5" role="region" aria-label={label}>
      <div className="marquee-track flex w-max">{row(false)}{row(true)}</div>
    </div>
  );
}
