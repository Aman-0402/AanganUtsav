import { MapPin, MessageCircle, Phone } from "lucide-react";
import { PLACE } from "../site";
import { directions, hello } from "../components/whatsapp";
import Section from "../components/Section";
import GlassCard from "../components/GlassCard";
import PageHero from "../components/PageHero";
import Amenities from "../components/Amenities";
import CtaBand from "../components/CtaBand";
import Steps from "../components/Steps";
import Faq from "../components/Faq";

export default function Contact() {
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
      <Section title="What you will find"><Amenities /></Section>
      <Section title="How booking works"><Steps /></Section>
      <Section title="Questions"><Faq /></Section>
      <CtaBand title="Ready to plan?" accent="Start with a date." />
    </>
  );
}
