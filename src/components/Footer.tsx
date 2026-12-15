import { DEVELOPER, PLACE } from "../site";
import { whatsappUrl } from "../logic.js";
import Link from "./Link";
import { NAV } from "./Header";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night-2/60 pb-28 pt-10 text-sm text-dim md:pb-10">
      <div className="wrap grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl text-gold">{PLACE.name}</p>
          <p className="mt-2 max-w-sm">{PLACE.tagline}.</p>
          <p className="mt-2">{PLACE.address}</p>
        </div>
        <nav aria-label="Footer" className="grid content-start gap-2">
          <Link to="/" className="hover:text-gold">Home</Link>
          {NAV.map((n) => <Link key={n.to} to={n.to} className="hover:text-gold">{n.label}</Link>)}
        </nav>
        <div className="grid content-start gap-2">
          <p>Prices on this site are estimates, confirmed on enquiry.</p>
          <p>
            Website by{" "}
            {DEVELOPER.phone
              ? <a className="font-bold text-gold underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${PLACE.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a>
              : <span className="font-bold text-mist">{DEVELOPER.name}</span>}
          </p>
          <p className="text-xs">Demo website for showing owners what a hotel or marriage hall site can look like.</p>
        </div>
      </div>
    </footer>
  );
}
