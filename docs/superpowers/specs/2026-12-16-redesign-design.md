# AanganUtsav redesign: 3D multi-page site

Date: 2026-12-16. Status: approved by the user in conversation, written for implementation.

## Goal

Replace the single plain page with a modern, multi-page site that has a real 3D hero. It must look
premium on desktop, tablet and phone. It is still a frontend-only demo for Bokaro Steel City hotel
and marriage hall owners.

## Decisions (from the user)

| Topic | Decision |
| --- | --- |
| 3D | Real 3D with three.js through react-three-fiber, lazy-loaded |
| Look | Royal dark luxury: midnight peacock background, gold accents, glass cards |
| Sections | Keep current content, add food menu, FAQ and booking steps, sticky WhatsApp and call bar |
| Imagery | 3D scenes and SVG illustrations only. No photos, no AI-generated venue images |
| Structure | Multi-page: Home, Halls, Rooms, Menu, Plan, Contact |
| Routing | Hash routing (`/#/halls`) because GitHub Pages cannot rewrite URLs |
| Width | Content max width 1500px, side padding grows on wide screens, stacked single column on mobile |

## Constraints that stay (Agent.md)

- Keep `noindex`. The "Sample website" banner is already removed.
- No real business name, prices or photos. No invented reviews, ratings or patient-style counts.
- No online payment or confirmed booking. Enquiries open WhatsApp only.
- Public repo: no lead data, no secrets.
- All editable business data stays in `src/site.ts`. Logic stays in `src/logic.js` with its tests in
  `test/`. Logic is not changed by the redesign.
- Every step: log entry in `Agent.md`, commit, push to `origin/main`. No co-author line.

## Stack

Existing: React 19, Vite, Tailwind 4, lucide-react, fontsource (Rozha One, Hind, self-hosted).

Add:

- `three`, `@react-three/fiber`, `@react-three/drei`: the 3D scene.
- `motion` (framer-motion successor): page transitions and scroll reveals.
- No router package. A small hash router lives in `src/router.tsx` (about 40 lines).

## Architecture

```
src/
  main.tsx            mounts <App/>
  App.tsx             shell: Header, Footer, StickyBar, Router outlet
  router.tsx          useHashRoute(), <Link/>, route table, scroll to top on change
  site.ts             data (adds menu dishes, faq, steps)
  logic.js            unchanged
  index.css           theme tokens, utilities
  components/
    Header.tsx        logo, nav, "Check a date" button, mobile menu
    Footer.tsx        address, links, "Website by", demo line
    StickyBar.tsx     WhatsApp, Call (only when phone set), Plan
    Section.tsx       width wrapper (max 1500px) and heading
    GlassCard.tsx     card with blur, border and tilt on hover (CSS 3D, pointer fine only)
    Reveal.tsx        scroll reveal, off under reduced motion
  three/
    HeroScene.tsx     lazy chunk: mandap, lawn, diyas, petals, lights
    useQuality.ts     picks "full", "lite" or "off" from screen, reduced motion, WebGL support
    ThumbScene.tsx    small shared 3D thumbnail used on Halls and Rooms cards
  pages/
    Home.tsx  Halls.tsx  Rooms.tsx  Menu.tsx  Plan.tsx  Contact.tsx
```

Each unit has one job. Pages read data from `site.ts` and call `logic.js`. The 3D folder is only
imported through `React.lazy`, so non-3D pages never download three.js.

## Pages

- **Home:** 3D hero (headline "Utsav aapka, aangan hamara", tagline, two buttons). Then teaser cards
  for halls, rooms and menu, a three-step booking strip, and a short FAQ.
- **Halls:** one card per venue: capacity, kind, rent, a 3D or SVG thumbnail, "Price this hall"
  that opens Plan with that hall chosen (query in the hash: `#/plan?hall=Utsav%20Hall`).
- **Rooms:** room cards with sleeps and nightly price, plus the room enquiry form from today's
  site, restyled.
- **Menu:** the three plates from `site.ts` with price per guest and an illustrated dish list. Dish
  names are generic and live in `site.ts`.
- **Plan:** today's function estimator and venue-fit form, restyled. Output is the same WhatsApp
  message from `functionMessage`.
- **Contact:** address, "Open in Google Maps", WhatsApp and call buttons, booking steps, FAQ.

## 3D hero

- Scene: a floating mandap (pillars, canopy, marigold garland), a lawn disc, a few diyas with glow,
  drifting petal particles, warm key light and cool rim light.
- Interaction: slow auto-rotate, camera parallax follows the pointer, scroll pulls the camera back.
- Quality levels from `useQuality`:
  - `full`: desktop, pointer fine, WebGL ok.
  - `lite`: phones and tablets. Fewer petals, no shadows, device pixel ratio capped at 1.5.
  - `off`: reduced motion, no WebGL, or a failed load. An SVG illustration of the same scene shows
    instead.
- The scene sits behind the text and never blocks it. Buttons are real DOM elements.
- Pause rendering when the tab is hidden or the hero is off screen (`frameloop="demand"` plus an
  IntersectionObserver).

## Visual system

- Tokens in `index.css` `@theme`: midnight `oklch(18% 0.04 215)`, peacock `oklch(32% 0.07 200)`,
  gold `oklch(80% 0.14 80)`, marigold `oklch(75% 0.16 65)`, text white at 92% and 70%.
- Fonts: Rozha One for display, Hind for body. Both stay self-hosted.
- Layout: `Section` uses `max-w-[1500px]` with `px-4 sm:px-8 xl:px-16`. Bento grids on Home.
  Under 768px everything is one column, the header collapses to a menu button, and the sticky bar
  shows WhatsApp, Call and Plan.
- Glass cards use `backdrop-filter` with a solid fallback colour so text stays readable.

## Accessibility and performance

- Contrast at least 4.5:1 for body text on the dark background. Visible keyboard focus ring.
- `prefers-reduced-motion`: no auto-rotate, no reveals, no smooth scroll, hero falls back to SVG.
- Canvas has `aria-hidden`. A text alternative sits in the page for the hero meaning.
- Route changes move focus to the page heading and update `document.title`.
- Budget: the entry chunk (no 3D) at most 120 kB gzip. The 3D chunk loads only on Home, after the
  first paint. Hero text and buttons are usable before the 3D loads.
- Test widths: 360, 768, 1280, 1920. Check there is no horizontal scroll.

## Content rules

- FAQ and steps are generic ("How do I book?", "Is the price final?"). No testimonials, no ratings,
  no guest counts claimed as achievements.
- Footer keeps "Website by", and a small line that this is a demo. `noindex` stays in `index.html`.
- Phone stays empty until the owner fills `src/site.ts`. Call button is hidden when empty.

## Testing

- `test/logic.test.mjs` stays as is and must pass.
- Add `test/router.test.mjs` for hash parsing (path and query), unknown route to Home.
- Gate each step with `npm run check`, `npm test`, `npm run build`.
- Manual check in a browser at the four widths, with and without reduced motion.

## Delivery steps

1. Foundation: dependencies, theme tokens, router, shell (Header, Footer, StickyBar), empty pages.
2. Home with the 3D hero, quality levels and SVG fallback.
3. Halls, Rooms, Menu pages and thumbnails.
4. Plan and Contact pages, FAQ, booking steps.
5. Polish: motion, responsive pass, accessibility pass, bundle size check.

Each step ends with an `Agent.md` log entry, a commit and a push.

## Out of scope

Backend, payments, real photos, reviews, analytics, multiple languages.
