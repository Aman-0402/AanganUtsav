import { PLACE } from "../site";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";

export default function Steps() {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {PLACE.steps.map((s, i) => (
        <li key={s.title}>
          <Reveal delay={i * 0.08} className="h-full">
            <GlassCard className="h-full">
              <p className="font-display text-5xl text-gold" aria-hidden>{i + 1}</p>
              <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
              <p className="mt-1 text-dim">{s.text}</p>
            </GlassCard>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
