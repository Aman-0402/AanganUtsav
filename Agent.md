# Agent rules and project notes

## Goal

AanganUtsav is a frontend-only sample website for hotels and marriage halls, shown to owners in
Bokaro Steel City to sell them a website. React, Vite, Tailwind. English. No backend.

## Editing

- Name, phone, address, halls, food plates, rooms, prices and the "Website by" line: `src/site.ts`.
- Logic (venue fit, estimates, WhatsApp messages): `src/logic.js`, tested in `test/`.
- Pages in `src/pages/` (Home, Halls, Rooms, Menu, Plan, Contact), hash routing in `src/router.js`
  (links look like `/#/halls`). Shared pieces in `src/components/`. 3D in `src/three/`, loaded lazily,
  with an SVG fallback for reduced motion and no WebGL.
- 3D planner: `src/three/venue.ts` builds a venue for any guest count, `planner.ts` is the camera, `components/VenueView.tsx`
  is the UI, seating maths is `arrange()` in `logic.js` (tested). Intro: `three/gate.ts` and `components/Loader.tsx`
  (`?intro` before the `#` replays it). Venue, room and plate pictures in `src/assets/rendered/` are drawn from the site's
  own models by `src/stills.ts` (dev only); no stock or real venue photos. Menu dishes, booking steps and FAQ are in
  `src/site.ts`.
- Commands: `npm run dev` (port 5184), `npm test`, `npm run check`, `npm run build`.
- Live: https://aman-0402.github.io/AanganUtsav/

## Rules

- After every change or upgrade, save progress in `Agent.md` (log entry below), then commit and
  push to `origin/main` without waiting to be asked. Applies to everything, including doc-only edits.
- No `Co-Authored-By` line or any other co-author or tool attribution in commits.
- Add a log entry below with every change.
- No "Sample website" banner (removed on user's request, 2026-12-16). Keep `noindex`. No real business's name, prices or photos, no
  invented reviews or ratings. No online payment or confirmed booking.
- This repository is public: no lead data, no secrets.

## Log

- 2026-12-21: Booking forms fixed for the live site. GitHub Pages has no `/api`, so the Contact form sent nothing and all three forms printed a code error. WhatsApp now opens first; the save to `server/` still runs where that server exists, and stays quiet where it does not.
- 2026-12-21: The venue table fits on phones: three columns, with "best for" under each venue name (`src/pages/Halls.tsx`).
- 2026-12-18: added README.md (what the site is, live link, pages).
- First version of the hotel and marriage hall demo. Developer name and phone are still
  placeholders.
- Tightened commit rule: every change or upgrade is logged here, committed and pushed, with no
  co-author or tool attribution.
- Removed the "Sample website" banner from `src/App.tsx`. `noindex` kept.
- Removed "sample" wording from the page title and meta description in `index.html` and from the
  address in `src/site.ts`.
- Wrote the redesign spec: `docs/superpowers/specs/2026-12-16-redesign-design.md` (3D hero with
  react-three-fiber, royal dark look, multi-page hash routing, 1500px max width).
- Wrote the redesign implementation plan: `docs/superpowers/plans/2026-12-16-redesign.md`.
- Task 1: added hash router (`src/router.js`, `src/useRoute.ts`) with tests.
- Task 2: added three, react-three-fiber, drei, motion; dark theme tokens; shell (Header, Footer, StickyBar); six route stubs; `site.ts` gets menu, steps, faq and loses photos.
- Task 3: Home page with lazy 3D hero (mandap, lawn, diyas, petals), SVG fallback, quality levels. Entry chunk 112 kB gzip, 3D chunk 243 kB gzip loads separately.
- Task 4: Halls, Rooms and Menu pages, small 3D thumbnails (only run on screen), shared WhatsApp helpers.
- Task 5: Plan page (estimator with sticky estimate card, preselects hall from the link) and Contact page (address, maps, WhatsApp, steps, FAQ).
- Task 6: pulled the hero camera back and moved the scene right on desktop. Checked at 360, 768, 1280 and 1920 px: no horizontal scroll, no console errors. Checked Halls -> Plan preselect, WhatsApp message, reduced-motion fallback, mobile menu. Entry chunk 115 kB gzip.
- Section 1 (images): Halls now uses matching placeholder illustrations (`src/assets/placeholders/`, `src/components/PhotoFrame.tsx`, `src/assets/images.ts`) instead of 3D thumbnails. 3D stays on the Home hero only. Rooms and Menu next.
- Section 2 (images): Rooms uses matching placeholder illustrations (standard, deluxe, suite). Removed the unused 3D thumbnail code (`Thumb.tsx`, `ThumbScene.tsx`). Menu next.
- Section 3 (images): Menu uses matching placeholder plate illustrations (veg thali, non-veg plate). All non-hero pages are now free of 3D. Realistic hero scene still pending.
- Hero part 1: detailed 3D mandap (banded pillars, canopy, thrones, marigold garlands, havan flame, flower pots), textured lawn, carpet, stars, fog, light panels. Files in `src/three/scene/`. Added `@react-three/postprocessing` (used in part 3). Entry chunk 119 kB gzip.
- Hero part 2: lantern posts with fairy lights, lit diyas along the carpet, rangoli, back-half tree line, moon (`src/three/scene/Decor.tsx`). Scene moved right on desktop to clear the headline.
- Dish photos on the Menu chips (7 free-licence Wikimedia Commons images, credits list on the Menu page). Hero part 3: bloom and vignette. Scroll effects: progress bar, hero parallax, event marquee, page fade (built with motion, free).
- Performance pass from Lighthouse: non-Home pages lazy-loaded, lighter motion setup, 3D starts when the browser is idle, phones/tablets and software-GPU browsers get the static hero (3D is desktop only), smaller hero textures and fewer particles. Entry chunk 116.6 kB gzip. Lighthouse (local production build): accessibility 100, best practices 100, SEO 60 (only because of the intentional noindex), performance about 70-84, 100 without the 3D.
- Removed the scroll progress bar. Home livelier: counting stats strip, big alternating venue showcase (numbered, gold glow, hover zoom), peacock gradient band, card edge glow, closing call-to-action with slowly turning gold mandalas (`Stats`, `Showcase`, `Mandala` in `src/components/`). All motion off for reduced motion.
- Inner pages livelier: shared `PageHero` banner (gradient, turning mandalas, garland edge, real h1) on Halls, Rooms, Menu, Plan, Contact; shared `CtaBand` closing block (Home, Halls, Rooms, Menu, Contact); hover zoom and gold price/guest chips on Halls and Rooms cards; gold hover on Menu dishes; glowing estimate card on Plan.
- More life and content: word-by-word headline, blurred page titles, falling petals on banners and CTA, shine on gold buttons, parallax venue pictures, drawn-in heading underlines, reverse second marquee, bouncing facility icons, pulsing timeline. New data in `src/site.ts` (amenities, packages, day, extras, roomPerks) and components Amenities, Packages, Timeline, Petals, Words. Home gains facilities, "A day at Aangan" timeline and three packages; Halls a compare table and facilities; Rooms in-room perks; Menu starters, counters, drinks and sweets; Contact facilities.

- Removed the footer "Demo website" line, the "Placeholder. Your photo goes here" badges and the "examples" wording on the Menu page (2026-12-18). `noindex` kept.
- Design polish: the counted numbers use a solid gold instead of gradient text.
- 2026-12-20: upgrade. 3D function planner on Plan (guests, mandap / round tables / rows, four decoration colours, day and
  night, five viewpoints and a walk from the gate; seats follow the guest count and the WhatsApp enquiry names the look).
  Flat placeholder drawings replaced by renders of the venues, rooms and food. Gate-opening intro. Content Security Policy
  added. "Website by" line names the developer. Checked: tests, type check, build, axe (0 violations), no sideways scroll
  320 to 2560px, no console errors, planner and enquiry on a phone-size screen.
- 2026-12-20: Speed on phones. Lighthouse mobile was 78 because Home was drawn and measured in one long step.
  The part below the first screen is now drawn after it, the hero text and venue pictures move with CSS scroll
  animation (not script), phones no longer open a 3D context just to check, and prices share one formatter.
  Local build: 100 / 100 / 100 (blocking time 20 ms, no layout shift).
- 2026-12-20: `PLACE.phone` in `src/site.ts` is now the owner's own number (their decision), so WhatsApp messages
  and the Call buttons reach them while this is a demo. Put the client's number there for a real business.
- Still to do: real name, phone, address, halls, prices and photos from the client; speed budget, a real-phone check, a
  screen reader check and uptime monitoring have not been done.

## Progress

- 2026-12-22: `recover.ts` (a build plugin) adds `recover.js` to every page: if a script or stylesheet of the site 404s after a deploy (old cached HTML), the page reloads once by itself instead of staying blank.
- 2026-12-22: the gate video is compressed from 6 MB to about 1.5 MB, without its unused sound track, for phones on mobile data.
- 2026-12-22: dropdowns were unreadable in Safari (pale text on a white box); they now use the dark style.

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.
