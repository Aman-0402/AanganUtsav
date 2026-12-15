import type { ReactNode } from "react";

type Props = { title?: string; intro?: string; id?: string; className?: string; children: ReactNode };

export default function Section({ title, intro, id, className = "", children }: Props) {
  return (
    <section id={id} className={`py-12 md:py-20 ${className}`}>
      <div className="wrap">
        {title && <h2 className="font-display text-4xl text-gold md:text-5xl">{title}</h2>}
        {intro && <p className="mt-3 max-w-2xl text-lg text-dim">{intro}</p>}
        <div className={title ? "mt-8 md:mt-10" : ""}>{children}</div>
      </div>
    </section>
  );
}
