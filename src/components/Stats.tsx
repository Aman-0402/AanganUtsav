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

/** Continuous editorial statistics strip with fine gold hairline dividers. */
export default function Stats({ items }: { items: Stat[] }) {
  return (
    <div className="border-y border-gold/20 bg-gradient-to-r from-transparent via-peacock/20 to-transparent py-10 md:py-14">
      <dl className="wrap grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-y-0">
        {items.map((s, i) => (
          <div
            key={s.label}
            className="group relative flex flex-col items-center justify-center px-4 text-center"
          >
            {i > 0 && (
              <span
                className="pointer-events-none absolute left-0 top-1/2 hidden h-16 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-gold/40 to-transparent md:block"
                aria-hidden
              />
            )}
            <dd className="font-display text-5xl tracking-tight text-gold transition-transform duration-500 group-hover:scale-105 md:text-6xl xl:text-7xl">
              <Count value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </dd>
            <dt className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-dim transition-colors duration-300 group-hover:text-mist">
              {s.label}
            </dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
