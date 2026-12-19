import type { ReactNode } from "react";
import Mandala from "./Mandala";
import Petals from "./Petals";
import * as m from "motion/react-m";

type Props = { eyebrow: string; title: ReactNode; intro?: string; children?: ReactNode; compact?: boolean };

/** Banner at the top of inner pages: gradient, turning mandalas, garland edge. */
export default function PageHero({ eyebrow, title, intro, children, compact }: Props) {
  return (
    <header className={`relative isolate overflow-hidden border-b border-gold/30 bg-gradient-to-br from-peacock via-night-2 to-night ${compact ? "pb-7 pt-6" : "pb-14 pt-16 md:pb-20 md:pt-24"}`}>
      <Petals />
      <Mandala spin className="absolute -right-20 -top-28 -z-10 size-[26rem] text-gold/20 md:size-[36rem]" />
      <Mandala spin className="absolute -bottom-40 left-1/4 -z-10 size-[20rem] text-marigold/10" />
      <div className="wrap">
        <p className="w-fit rounded-full border border-gold/50 bg-night/50 px-4 py-1 text-sm font-semibold uppercase tracking-widest text-gold">{eyebrow}</p>
        <m.h1 initial={{ opacity: 0, y: 30, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.8, ease: "easeOut" }} className={`max-w-4xl font-display leading-[1.1] text-balance ${compact ? "mt-3 text-4xl md:text-5xl" : "mt-5 text-5xl md:text-7xl"}`}>{title}</m.h1>
        {intro && <p className={`max-w-2xl text-lg text-mist/85 ${compact ? "mt-2" : "mt-4 md:text-xl"}`}>{intro}</p>}
        {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
      </div>
      <div className="toran absolute inset-x-0 bottom-0 opacity-80" aria-hidden />
    </header>
  );
}
