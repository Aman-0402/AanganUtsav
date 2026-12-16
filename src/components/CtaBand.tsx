import { ArrowRight } from "lucide-react";
import Link from "./Link";
import Mandala from "./Mandala";
import Petals from "./Petals";

/** Closing call to action with turning mandalas. */
export default function CtaBand({ title = "Your date is waiting.", accent = "Ask us today." }: { title?: string; accent?: string }) {
  return (
    <section className="relative isolate overflow-hidden border-t border-gold/30 bg-gradient-to-br from-peacock via-night-2 to-night py-20 md:py-28">
      <Petals />
      <Mandala spin className="absolute -right-24 -top-24 -z-10 size-[28rem] text-gold/20 md:size-[40rem]" />
      <Mandala spin className="absolute -bottom-32 -left-24 -z-10 size-[22rem] text-marigold/15" />
      <div className="wrap text-center">
        <h2 className="mx-auto max-w-3xl font-display text-4xl text-balance md:text-6xl">{title} <span className="text-gold">{accent}</span></h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-mist/80">Plan the guests and food, see the estimate, then send it on WhatsApp.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/plan" className="btn btn-gold text-lg">Check a date<ArrowRight size={18} aria-hidden /></Link>
          <Link to="/contact" className="btn text-lg">Visit us</Link>
        </div>
      </div>
    </section>
  );
}
