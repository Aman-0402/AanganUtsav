import { MessageCircle, Phone } from "lucide-react";
import { PLACE } from "../site";
import { hello } from "./whatsapp";
import Link from "./Link";

export default function StickyBar() {
  return (
    <>
      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/15 bg-night/95 p-3 backdrop-blur md:hidden">
        {PLACE.phone && <a className="btn flex-1" href={`tel:+91${PLACE.phone}`}><Phone size={18} aria-hidden />Call</a>}
        <a className="btn flex-1" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
        <Link to="/plan" className="btn btn-solid flex-1">Plan</Link>
      </nav>
      <aside aria-label="WhatsApp">
      <a className="btn btn-solid fixed bottom-6 right-6 z-40 hidden rounded-full shadow-xl md:inline-flex" href={hello} target="_blank" rel="noreferrer">
        <MessageCircle size={20} aria-hidden />WhatsApp us
      </a>
      </aside>
    </>
  );
}
