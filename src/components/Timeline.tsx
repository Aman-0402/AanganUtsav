import { PLACE } from "../site";
import Reveal from "./Reveal";

/** A function day from morning to late night. A gold line joins the stops. */
export default function Timeline() {
  return (
    <ol className="relative grid gap-8 md:grid-cols-5 md:gap-4">
      <span className="absolute left-[1.15rem] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-gold via-marigold to-transparent md:left-0 md:top-[1.15rem] md:h-px md:w-full md:bg-gradient-to-r" aria-hidden />
      {PLACE.day.map((d, i) => (
        <li key={d.time} className="relative pl-12 md:pl-0 md:pt-12">
          <Reveal delay={i * 0.1}>
            <span className="timeline-dot absolute left-0 top-0 grid size-9 place-items-center rounded-full border-2 border-gold bg-night font-display text-gold" aria-hidden>{i + 1}</span>
            <p className="text-sm font-semibold uppercase tracking-widest text-marigold">{d.time}</p>
            <h3 className="mt-1 font-display text-2xl">{d.title}</h3>
            <p className="mt-1 text-dim">{d.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
