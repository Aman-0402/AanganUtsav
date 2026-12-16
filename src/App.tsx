import { lazy, Suspense, useEffect, useRef } from "react";
import { domAnimation, LazyMotion, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import ScrollProgress from "./components/ScrollProgress";
import { useRoute } from "./useRoute";
import { PLACE } from "./site";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StickyBar from "./components/StickyBar";
import Home from "./pages/Home";
const Halls = lazy(() => import("./pages/Halls"));
const Rooms = lazy(() => import("./pages/Rooms"));
const Menu = lazy(() => import("./pages/Menu"));
const Plan = lazy(() => import("./pages/Plan"));
const Contact = lazy(() => import("./pages/Contact"));

const PAGES: Record<string, { title: string; Page: React.ComponentType }> = {
  "/": { title: "Marriage hall and hotel in Bokaro Steel City", Page: Home },
  "/halls": { title: "Lawn and halls", Page: Halls },
  "/rooms": { title: "Rooms", Page: Rooms },
  "/menu": { title: "Food menu", Page: Menu },
  "/plan": { title: "Plan your function", Page: Plan },
  "/contact": { title: "Contact and visit", Page: Contact },
};

export default function App() {
  const { path } = useRoute();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const reduce = useReducedMotion();
  const { title, Page } = PAGES[path] ?? PAGES["/"];

  useEffect(() => {
    document.title = `${PLACE.name} | ${title}`;
    // Move focus to the page on route change, but not on first load.
    if (first.current) first.current = false;
    else main.current?.focus({ preventScroll: true });
  }, [path, title]);

  return (
    <>
      <a href="#main" className="sr-only-skip btn btn-solid" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>Skip to content</a>
      <LazyMotion features={domAnimation} strict>
      <ScrollProgress />
      <Header path={path} />
      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        <m.div key={path} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: "easeOut" }}>
          <Suspense fallback={<div className="min-h-[60svh]" />}><Page /></Suspense>
        </m.div>
      </main>
      <Footer />
      <StickyBar />
      </LazyMotion>
    </>
  );
}
