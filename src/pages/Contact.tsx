import { useEffect, useState } from "react";
import { MapPin, MessageCircle, Phone, RefreshCw, Send } from "lucide-react";
import { PLACE } from "../site";
import { rupees } from "../logic.js";
import { directions, hello, values } from "../components/whatsapp";
import { fetchEnquiries, submitContactMessage, type SavedEnquiries } from "../api";
import Section from "../components/Section";
import GlassCard from "../components/GlassCard";
import PageHero from "../components/PageHero";
import Amenities from "../components/Amenities";
import CtaBand from "../components/CtaBand";
import Steps from "../components/Steps";
import Faq from "../components/Faq";

export default function Contact() {
  const [sentRef, setSentRef] = useState("");
  const [sendError, setSendError] = useState("");
  const [saved, setSaved] = useState<SavedEnquiries | null>(null);

  const loadSaved = () => {
    fetchEnquiries().then(setSaved).catch(() => {});
  };

  useEffect(() => {
    loadSaved();
  }, []);

  return (
    <>
      <PageHero eyebrow="Visit" title={<>Come and <span className="text-gold">see the venue</span></>} intro="Message us, pick a time, and walk through the lawn, hall and rooms before you decide." />
      <Section>
        <GlassCard tilt={false} className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="flex items-start gap-3 text-xl"><MapPin className="mt-1 shrink-0 text-gold" aria-hidden />{PLACE.address}</p>
            <p className="mt-3 text-dim">{PLACE.tagline}.</p>
          </div>
          <div className="grid gap-3">
            <a className="btn btn-solid" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp us</a>
            {PLACE.phone && <a className="btn" href={`tel:+91${PLACE.phone}`}><Phone size={18} aria-hidden />Call {PLACE.phone}</a>}
            <a className="btn" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Open in Google Maps</a>
          </div>
        </GlassCard>
      </Section>
      <Section title="Send a message">
        <form
          className="glass grid gap-4 rounded-2xl p-5 sm:grid-cols-2 sm:p-6"
          onSubmit={async (e) => {
            const form = e.currentTarget;
            const v = values(e);
            setSendError("");
            try {
              const saved = await submitContactMessage({ name: v.name, phone: v.phone, message: v.message });
              setSentRef(saved.id);
              form.reset();
              loadSaved();
            } catch (err) {
              setSendError(err instanceof Error ? err.message : "Could not send message");
            }
          }}
        >
          <label className="label">Your name
            <input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" />
          </label>
          <label className="label">Phone number (optional)
            <input className="field" name="phone" type="tel" maxLength={20} autoComplete="tel" />
          </label>
          <label className="label sm:col-span-2">Message
            <textarea className="field min-h-24 py-2" name="message" required maxLength={500} placeholder="Ask about dates, visit timings, or catering..." />
          </label>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button className="btn btn-gold" type="submit"><Send size={18} aria-hidden />Send message</button>
            {sentRef && <p className="rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-sm font-semibold text-gold" role="status">Message received! Reference: <span className="tabular-nums">{sentRef}</span></p>}
            {sendError && <p className="text-sm text-marigold" role="alert">{sendError}</p>}
          </div>
        </form>
      </Section>
      <Section title="What you will find"><Amenities /></Section>
      {saved && (saved.functionEnquiries.length > 0 || saved.roomEnquiries.length > 0 || saved.contactMessages.length > 0) && (
        <Section title="Recent enquiries">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-sm text-dim">Live records saved in the backend.</p>
            <button type="button" className="chip" onClick={loadSaved}><RefreshCw size={15} aria-hidden />Refresh</button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {saved.functionEnquiries.slice(0, 3).map((f) => (
              <GlassCard key={f.id} className="grid gap-1 text-sm">
                <p className="font-bold text-gold tabular-nums">{f.id} · {f.event}</p>
                <p className="font-semibold text-mist">{f.name} ({f.guests} guests)</p>
                <p className="text-dim">{f.venue} · {f.date}</p>
                <p className="font-display text-xl text-gold tabular-nums">{rupees(f.total)}</p>
              </GlassCard>
            ))}
            {saved.roomEnquiries.slice(0, 3).map((r) => (
              <GlassCard key={r.id} className="grid gap-1 text-sm">
                <p className="font-bold text-gold tabular-nums">{r.id} · Room</p>
                <p className="font-semibold text-mist">{r.name} ({r.rooms} × {r.room})</p>
                <p className="text-dim">{r.checkIn} → {r.checkOut}</p>
                <p className="font-display text-xl text-gold tabular-nums">{rupees(r.total)}</p>
              </GlassCard>
            ))}
            {saved.contactMessages.slice(0, 3).map((m) => (
              <GlassCard key={m.id} className="grid gap-1 text-sm">
                <p className="font-bold text-gold tabular-nums">{m.id} · Message</p>
                <p className="font-semibold text-mist">{m.name}</p>
                <p className="text-dim">{m.message}</p>
              </GlassCard>
            ))}
          </div>
        </Section>
      )}
      <Section title="How booking works"><Steps /></Section>
      <Section title="Questions"><Faq /></Section>
      <CtaBand title="Ready to plan?" accent="Start with a date." />
    </>
  );
}
