import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

type Stat = { value: number; prefix?: string; suffix?: string; label: string };

function Count({ value, prefix = "", suffix = "" }: Omit<Stat, "label">) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (reduce || !ref.current) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / 1400, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, reduce]);

  return <span ref={ref}>{prefix}{n.toLocaleString("en-IN")}{suffix}</span>;
}

/** Row of big counting numbers. */
export default function Stats({ items }: { items: Stat[] }) {
  return (
    <dl className="wrap grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="bg-night/90 px-4 py-8 text-center md:py-10">
          <dt className="order-2 mt-1 text-sm font-semibold uppercase tracking-widest text-dim">{s.label}</dt>
          <dd className="bg-gradient-to-b from-gold to-marigold bg-clip-text font-display text-5xl text-transparent md:text-6xl">
            <Count value={s.value} prefix={s.prefix} suffix={s.suffix} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
