import { Leaf, Drumstick } from "lucide-react";
import { PLACE } from "../site";
import { rupees } from "../logic.js";
import Section from "../components/Section";
import GlassCard from "../components/GlassCard";
import Reveal from "../components/Reveal";
import Link from "../components/Link";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import PhotoFrame from "../components/PhotoFrame";
import type { ImageKey } from "../assets/images";
import { commonsUrl, DISH_CREDITS, DISH_IMAGES, type DishKey } from "../assets/dishImages";

export default function Menu() {
  return (
    <>
    <PageHero eyebrow="Food" title={<>Plates that <span className="text-gold">fill the table</span></>} intro="Pick a plate when you plan your function. Price is per guest. You can also book the hall without food." />
    <Section>
      <h2 className="sr-only">Food plates</h2>
      <ul className="grid gap-5 md:grid-cols-2">
        {PLACE.menu.map((m, i) => {
          const price = PLACE.plates.find((p) => p.name === m.plate)?.price ?? 0;
          const Icon = m.plate.toLowerCase().startsWith("non") ? Drumstick : Leaf;
          return (
            <li key={m.plate}>
              <Reveal delay={i * 0.08} className="h-full">
                <GlassCard className="h-full">
                  <PhotoFrame name={m.photo as ImageKey} alt={`${m.plate}: ${m.dishes.map((d) => d.name).join(", ")}`} className="mb-5" />
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-3 font-display text-3xl"><Icon className="text-gold" aria-hidden />{m.plate}</h3>
                    <p className="text-right font-display text-3xl text-gold tabular-nums">{rupees(price)}<span className="block font-sans text-sm text-dim">per guest</span></p>
                  </div>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {m.dishes.map((d) => (
                      <li key={d.name} className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/5 p-2 pr-3 transition-colors hover:border-gold/50 hover:bg-gold/10">
                        <img src={DISH_IMAGES[d.photo as DishKey]} alt="" width={48} height={48} loading="lazy" className="size-12 shrink-0 rounded-md object-cover" />
                        {d.name}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-dim">Menu items can change. The final menu is agreed when you enquire.</p>
      <Link to="/plan" className="btn btn-gold mt-5">Add food to your estimate</Link>
      <details className="mt-8 text-sm text-dim">
        <summary className="cursor-pointer font-semibold">Photo credits</summary>
        <p className="mt-2">Dish photos are free-licence images from Wikimedia Commons, cropped and resized.</p>
        <ul className="mt-2 grid gap-1 sm:grid-cols-2">
          {DISH_CREDITS.map((c) => (
            <li key={c.key}>{c.dish}: <a className="underline" href={commonsUrl(c.title)} target="_blank" rel="noreferrer">{c.title.replace(/\.[a-z]+$/i, "")}</a> by {c.author}, <a className="underline" href={c.licenceUrl} target="_blank" rel="noreferrer">{c.licence}</a></li>
          ))}
        </ul>
      </details>
    </Section>
    <Section title="Add more to the feast" intro="Starters, live counters, drinks and sweets can be added to any plate. Ask for a quote." className="bg-gradient-to-b from-transparent via-peacock/20 to-transparent">
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {PLACE.extras.map((g, i) => (
          <li key={g.group}>
            <Reveal delay={i * 0.08} className="h-full">
              <GlassCard className="h-full">
                <h3 className="font-display text-2xl text-gold">{g.group}</h3>
                <ul className="mt-4 grid gap-2">
                  {g.items.map((t) => <li key={t} className="flex items-center gap-2"><span className="text-gold" aria-hidden>✦</span>{t}</li>)}
                </ul>
              </GlassCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
    <CtaBand title="Hungry guests?" accent="Add food to your plan." />
    </>
  );
}
