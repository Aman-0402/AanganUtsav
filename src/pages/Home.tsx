import { lazy, startTransition, Suspense, useEffect, useRef, useState } from "react";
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
import Amenities from "../components/Amenities";
import Packages from "../components/Packages";
import Timeline from "../components/Timeline";
import Words from "../components/Words";
import CtaBand from "../components/CtaBand";
import { IMAGES } from "../assets/images";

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

  const [intro, setIntro] = useState(false);
  useEffect(() => {
    const html = document.documentElement;
    const read = () => setIntro(html.classList.contains("intro"));
    read();
    const watch = new MutationObserver(read);
    watch.observe(html, { attributeFilter: ["class"] });
    return () => watch.disconnect();
  }, []);

  // Everything below the first screen is drawn after it, in small steps, so a phone is never stuck.
  const [rest, setRest] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setTimeout(() => startTransition(() => setRest(true))));
    return () => cancelAnimationFrame(frame);
  }, []);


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
              <HeroScene quality={quality} active={visible && !intro} />
            </Suspense>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-night/80 via-night/20 to-transparent max-md:hidden" />
        </div>
        <div className="hero-copy wrap flex min-h-[88svh] flex-col justify-end gap-6 pb-14 pt-20 md:justify-center md:pb-20">
          <p className="w-fit rounded-full border border-gold/50 bg-night/60 px-4 py-1 text-sm font-semibold text-gold">{PLACE.address}</p>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.12] text-balance md:text-7xl xl:text-8xl">
            <Words text="Utsav aapka," start={0.1} /> <Words text="aangan hamara" className="text-gold" start={0.4} />
          </h1>
          <p className="max-w-xl text-lg text-mist/90 md:text-xl">{PLACE.tagline}. See what your function will cost, then ask about the date on WhatsApp.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/plan" className="btn btn-gold text-lg">See your function in 3D<ArrowRight size={18} aria-hidden /></Link>
            <Link to="/halls" className="btn text-lg">See the halls</Link>
          </div>
          <p className="sr-only">A decorated marriage mandap on a lawn lit by oil lamps, with marigold petals falling.</p>
        </div>
      </div>

      {/* Holds the space, so the footer does not jump when the rest arrives. */}
      {!rest && <div className="min-h-svh" aria-hidden />}
      {rest && (
        <>
        <Marquee items={PLACE.events} />
        <div className="marquee-rev"><Marquee label="What we arrange" items={["Decoration", "Catering", "Music and DJ", "Rooms", "Parking", "Photo corners"]} /></div>

        <div className="py-12 md:py-16">
          <Stats items={[
            { value: biggest, suffix: "+", label: "Guests in the lawn" },
            { value: PLACE.venues.length, label: "Venues" },
            { value: plates[0].price, prefix: "Rs ", label: "Plate from" },
            { value: cheapestRoom, prefix: "Rs ", label: "Room a night" },
          ]} />
        </div>

        <section className="wrap">
          <Reveal>
            <div className="see-band">
              <img src={IMAGES.banquet} alt="" width={800} height={600} loading="lazy" />
              <div>
                <h2 className="font-display text-4xl text-gold md:text-5xl">Walk through it before you book</h2>
                <p className="mt-3 text-lg text-mist/90">Set the guest count, seating and decoration colour. The hall arranges itself and the price updates.</p>
                <Link to="/plan" className="btn btn-gold mt-5 text-lg">Try the 3D planner<ArrowRight size={18} aria-hidden /></Link>
              </div>
            </div>
          </Reveal>
        </section>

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

        <Section title="Made for big days" intro="Everything a family needs, from the first lamp to the last dance.">
          <Amenities />
        </Section>

        <Section className="bg-gradient-to-b from-transparent via-peacock/20 to-transparent" title="A day at Aangan" intro="How a typical function unfolds with us.">
          <Timeline />
        </Section>

        <Section title="Function packages" intro="Starting points for your budget. Every package can be changed.">
          <Packages />
        </Section>

        <Section title="How booking works"><Steps /></Section>
        <Section title="Questions"><Faq /></Section>

        <CtaBand />
        </>
      )}
    </>
  );
}
