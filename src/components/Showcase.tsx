import { ArrowRight, Users } from "lucide-react";
import { PLACE } from "../site";
import { rupees } from "../logic.js";
import { IMAGES, type ImageKey } from "../assets/images";
import Link from "./Link";
import Reveal from "./Reveal";

/** Big alternating picture and text rows, one per venue. */
export default function Showcase() {
  return (
    <div className="grid gap-16 md:gap-24">
      {PLACE.venues.map((v, i) => (
        <Reveal key={v.name}>
          <article className={`grid items-center gap-6 md:grid-cols-2 md:gap-14 ${i % 2 ? "md:[&>figure]:order-2" : ""}`}>
            <figure className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-gold/30 shadow-[0_30px_80px_-30px_oklch(82%_0.13_85/0.35)]">
              <img src={IMAGES[v.photo as ImageKey]} alt={`${v.name}, ${v.kind}`} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-night/80 px-3 py-1 text-xs font-semibold text-dim">Placeholder. Your photo goes here</figcaption>
            </figure>
            <div>
              <p className="font-display text-7xl leading-none text-gold/25 md:text-8xl" aria-hidden>0{i + 1}</p>
              <h3 className="-mt-4 font-display text-4xl text-mist md:text-5xl">{v.name}</h3>
              <p className="mt-3 text-lg text-dim">{v.kind}</p>
              <ul className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
                <li className="flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-gold"><Users size={16} aria-hidden />Up to {v.max} guests</li>
                <li className="rounded-full border border-white/20 px-4 py-2">Rent from {rupees(v.rent)}</li>
              </ul>
              <Link to={`/plan?hall=${encodeURIComponent(v.name)}`} className="btn btn-gold mt-6">Price this venue<ArrowRight size={18} aria-hidden /></Link>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
