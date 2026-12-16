import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowRight, BedDouble, Landmark, Utensils } from "lucide-react";
import { PLACE } from "../site";
import { rupees } from "../logic.js";
import { useQuality } from "../three/useQuality";
import HeroFallback from "../three/HeroFallback";
import Link from "../components/Link";
import Section from "../components/Section";
import GlassCard from "../components/GlassCard";
import Reveal from "../components/Reveal";
import Steps from "../components/Steps";
import Faq from "../components/Faq";
import Marquee from "../components/Marquee";
import Stats from "../components/Stats";
import Showcase from "../components/Showcase";
import Mandala from "../components/Mandala";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

const HeroScene = lazy(() => import("../three/HeroScene"));

export default function Home() {
  const quality = useQuality();
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // Start the 3D only after the page is idle, so text and buttons are usable first.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const start = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = globalThis.setTimeout(start, 1200);
    return () => globalThis.clearTimeout(id);
  }, []);
  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 500], [0, reduce ? 0 : -70]);
  const textOpacity = useTransform(scrollY, [0, 420], [1, reduce ? 1 : 0.15]);

  const biggest = Math.max(...PLACE.venues.map((v) => v.max));
  const cheapestRoom = Math.min(...PLACE.rooms.map((r) => r.price));
  const plates = PLACE.plates.filter((p) => p.price > 0);

  return (
    <>
      <div ref={box} className="relative isolate min-h-[88svh] overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {quality === "off" || !ready ? (
            <HeroFallback />
          ) : (
            <Suspense fallback={<HeroFallback />}>
              <HeroScene quality={quality} active={visible} />
            </Suspense>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-night/80 via-night/20 to-transparent max-md:hidden" />
        </div>
        <m.div style={{ y: textY, opacity: textOpacity }} className="wrap flex min-h-[88svh] flex-col justify-end gap-6 pb-14 pt-20 md:justify-center md:pb-20">
          <p className="w-fit rounded-full border border-gold/50 bg-night/60 px-4 py-1 text-sm font-semibold text-gold">{PLACE.address}</p>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.12] text-balance md:text-7xl xl:text-8xl">
            Utsav aapka, <span className="text-gold">aangan hamara</span>
          </h1>
          <p className="max-w-xl text-lg text-mist/90 md:text-xl">{PLACE.tagline}. See what your function will cost, then ask about the date on WhatsApp.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/plan" className="btn btn-gold text-lg">Check a date<ArrowRight size={18} aria-hidden /></Link>
            <Link to="/halls" className="btn text-lg">See the halls</Link>
          </div>
          <p className="sr-only">A decorated marriage mandap on a lawn lit by oil lamps, with marigold petals falling.</p>
        </m.div>
      </div>

      <Marquee items={PLACE.events} />

      <div className="py-12 md:py-16">
        <Stats items={[
          { value: biggest, suffix: "+", label: "Guests in the lawn" },
          { value: PLACE.venues.length, label: "Venues" },
          { value: plates[0].price, prefix: "Rs ", label: "Plate from" },
          { value: cheapestRoom, prefix: "Rs ", label: "Room a night" },
        ]} />
      </div>

      <Section title="Pick your venue" intro="Lawn under the stars or a cool banquet hall. Each one shows what it holds and what it costs.">
        <Showcase />
      </Section>

      <Section className="relative overflow-hidden bg-gradient-to-b from-transparent via-peacock/25 to-transparent" title="Everything for your function" intro="One place for the lawn, the hall, the food and rooms for guests.">
        <div className="grid gap-4 md:grid-cols-3">
          <Reveal className="h-full"><GlassCard className="h-full">
            <Landmark className="text-gold" size={32} aria-hidden />
            <h3 className="mt-3 font-display text-3xl">Lawn and halls</h3>
            <p className="mt-2 text-dim">{PLACE.venues.length} spaces, from {Math.min(...PLACE.venues.map((v) => v.max))} to {biggest} guests. Rent from {rupees(Math.min(...PLACE.venues.map((v) => v.rent)))}.</p>
            <Link to="/halls" className="mt-4 inline-flex items-center gap-1 font-bold text-gold">See halls<ArrowRight size={16} aria-hidden /></Link>
          </GlassCard></Reveal>
          <Reveal delay={0.08} className="h-full"><GlassCard className="h-full">
            <Utensils className="text-gold" size={32} aria-hidden />
            <h3 className="mt-3 font-display text-3xl">Food plates</h3>
            <p className="mt-2 text-dim">{plates.map((p) => `${p.name} ${rupees(p.price)}`).join(", ")} per guest.</p>
            <Link to="/menu" className="mt-4 inline-flex items-center gap-1 font-bold text-gold">See the menu<ArrowRight size={16} aria-hidden /></Link>
          </GlassCard></Reveal>
          <Reveal delay={0.16} className="h-full"><GlassCard className="h-full">
            <BedDouble className="text-gold" size={32} aria-hidden />
            <h3 className="mt-3 font-display text-3xl">Rooms for guests</h3>
            <p className="mt-2 text-dim">{PLACE.rooms.length} room types from {rupees(cheapestRoom)} a night.</p>
            <Link to="/rooms" className="mt-4 inline-flex items-center gap-1 font-bold text-gold">See rooms<ArrowRight size={16} aria-hidden /></Link>
          </GlassCard></Reveal>
        </div>
      </Section>

      <Section title="How booking works"><Steps /></Section>
      <Section title="Questions"><Faq /></Section>

      <section className="relative isolate overflow-hidden border-t border-gold/30 bg-gradient-to-br from-peacock via-night-2 to-night py-20 md:py-28">
        <Mandala spin className="absolute -right-24 -top-24 -z-10 size-[28rem] text-gold/20 md:size-[40rem]" />
        <Mandala spin className="absolute -bottom-32 -left-24 -z-10 size-[22rem] text-marigold/15" />
        <div className="wrap text-center">
          <h2 className="mx-auto max-w-3xl font-display text-4xl text-balance md:text-6xl">Your date is waiting. <span className="text-gold">Ask us today.</span></h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-mist/80">Plan the guests and food, see the estimate, then send it on WhatsApp.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/plan" className="btn btn-gold text-lg">Check a date<ArrowRight size={18} aria-hidden /></Link>
            <Link to="/contact" className="btn text-lg">Visit us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
