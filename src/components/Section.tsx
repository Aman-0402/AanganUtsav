import type { ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

type Props = { title?: string; intro?: string; id?: string; className?: string; children: ReactNode };

export default function Section({ title, intro, id, className = "", children }: Props) {
  const reduce = useReducedMotion();
  return (
    <section id={id} className={`py-12 md:py-20 ${className}`}>
      <div className="wrap">
        {title && (
          <m.div initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }}>
            <h2 className="font-display text-4xl text-gold md:text-5xl">{title}</h2>
            <m.span className="mt-3 block h-1 w-24 origin-left rounded-full bg-gradient-to-r from-gold to-transparent" initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} aria-hidden />
          </m.div>
        )}
        {intro && <p className="mt-3 max-w-2xl text-lg text-dim">{intro}</p>}
        <div className={title ? "mt-8 md:mt-10" : ""}>{children}</div>
      </div>
    </section>
  );
}
