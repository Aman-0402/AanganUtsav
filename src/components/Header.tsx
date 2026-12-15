import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PLACE } from "../site";
import Link from "./Link";

export const NAV = [
  { to: "/halls", label: "Halls" },
  { to: "/rooms", label: "Rooms" },
  { to: "/menu", label: "Menu" },
  { to: "/plan", label: "Plan" },
  { to: "/contact", label: "Contact" },
];

export default function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night/80 backdrop-blur">
      <div className="toran" aria-hidden />
      <div className="wrap flex items-center justify-between gap-3 py-3">
        <Link to="/" className="font-display text-2xl text-gold md:text-3xl">{PLACE.name}</Link>
        <nav aria-label="Main" className="hidden items-center gap-7 font-semibold md:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className={`py-2 hover:text-gold ${path === n.to ? "text-gold underline decoration-2 underline-offset-8" : ""}`}>
              <span aria-current={path === n.to ? "page" : undefined}>{n.label}</span>
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/plan" className="btn btn-gold hidden sm:inline-flex">Check a date</Link>
          <button className="btn px-3 md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}<span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="wrap grid gap-1 pb-4 md:hidden">
          {[{ to: "/", label: "Home" }, ...NAV].map((n) => (
            <Link key={n.to} to={n.to} className={`rounded-lg px-3 py-3 text-lg font-semibold ${path === n.to ? "bg-white/10 text-gold" : ""}`}>{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
