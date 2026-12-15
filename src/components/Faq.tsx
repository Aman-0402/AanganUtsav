import { ChevronDown } from "lucide-react";
import { PLACE } from "../site";

export default function Faq() {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {PLACE.faq.map((f) => (
        <details key={f.q} className="glass group rounded-2xl p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-lg font-bold">
            {f.q}<ChevronDown className="shrink-0 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="mt-3 text-dim">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
