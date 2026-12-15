import type { FormEvent } from "react";
import { whatsappUrl } from "../logic.js";
import { PLACE } from "../site";

export const send = (text: string) => window.open(whatsappUrl(PLACE.phone, text), "_blank", "noopener");

export const values = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
};

export const hello = whatsappUrl(PLACE.phone, `Hello ${PLACE.name}, I have a question.`);

export const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE.mapQuery)}`;
