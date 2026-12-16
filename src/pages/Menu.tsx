import { Leaf, Drumstick } from "lucide-react";
import { PLACE } from "../site";
import { rupees } from "../logic.js";
import Section from "../components/Section";
import GlassCard from "../components/GlassCard";
import Reveal from "../components/Reveal";
import Link from "../components/Link";
import PhotoFrame from "../components/PhotoFrame";
import type { ImageKey } from "../assets/images";

export default function Menu() {
  return (
    <Section title="Food menu" intro="Pick a plate when you plan your function. Price is per guest. You can also book the hall without food.">
      <ul className="grid gap-5 md:grid-cols-2">
        {PLACE.menu.map((m, i) => {
          const price = PLACE.plates.find((p) => p.name === m.plate)?.price ?? 0;
          const Icon = m.plate.toLowerCase().startsWith("non") ? Drumstick : Leaf;
          return (
            <li key={m.plate}>
              <Reveal delay={i * 0.08} className="h-full">
                <GlassCard className="h-full">
                  <PhotoFrame name={m.photo as ImageKey} alt={`${m.plate}: ${m.dishes.join(", ")}`} className="mb-5" />
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-3 font-display text-3xl"><Icon className="text-gold" aria-hidden />{m.plate}</h3>
                    <p className="text-right font-display text-3xl text-gold tabular-nums">{rupees(price)}<span className="block font-sans text-sm text-dim">per guest</span></p>
                  </div>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {m.dishes.map((d) => <li key={d} className="rounded-lg bg-white/5 px-3 py-2">{d}</li>)}
                  </ul>
                </GlassCard>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-dim">Menu items are examples and can change. Final menu is agreed when you enquire.</p>
      <Link to="/plan" className="btn btn-gold mt-5">Add food to your estimate</Link>
    </Section>
  );
}
