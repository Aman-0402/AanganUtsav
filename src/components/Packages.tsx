import { ArrowRight, Check } from "lucide-react";
import { PLACE } from "../site";
import { rupees } from "../logic.js";
import Link from "./Link";
import Reveal from "./Reveal";

/** Three function bundles. The middle one is raised and glows. */
export default function Packages() {
  return (
    <ul className="grid items-stretch gap-5 md:grid-cols-3">
      {PLACE.packages.map((p, i) => (
        <li key={p.name}>
          <Reveal delay={i * 0.1} className="h-full">
            <div className={`glass tilt relative flex h-full flex-col rounded-3xl p-6 sm:p-8 ${p.popular ? "border-gold/70 shadow-[0_30px_90px_-30px_oklch(82%_0.13_85/0.6)] md:-translate-y-4" : ""}`}>
              {p.popular && <span className="absolute -top-3 left-6 rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-widest text-night">Most chosen</span>}
              <h3 className="font-display text-4xl text-gold">{p.name}</h3>
              <p className="mt-1 text-dim">{p.for} · {p.venue}</p>
              <p className="mt-5 font-display text-5xl tabular-nums">{rupees(p.from)}<span className="block font-sans text-sm text-dim">starting estimate</span></p>
              <ul className="mt-6 grid gap-3">
                {p.items.map((t) => <li key={t} className="flex items-start gap-3"><Check size={18} className="mt-1 shrink-0 text-gold" aria-hidden />{t}</li>)}
              </ul>
              <Link to="/plan" className={`btn mt-8 ${p.popular ? "btn-gold" : ""}`}>Plan this<ArrowRight size={18} aria-hidden /></Link>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
