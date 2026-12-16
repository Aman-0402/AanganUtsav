import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import ScrollProgress from "./components/ScrollProgress";
import { useRoute } from "./useRoute";
import { PLACE } from "./site";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StickyBar from "./components/StickyBar";
import Home from "./pages/Home";
import Halls from "./pages/Halls";
import Rooms from "./pages/Rooms";
import Menu from "./pages/Menu";
import Plan from "./pages/Plan";
import Contact from "./pages/Contact";

const PAGES: Record<string, { title: string; Page: () => React.JSX.Element }> = {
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
      <ScrollProgress />
      <Header path={path} />
      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        <motion.div key={path} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: "easeOut" }}>
          <Page />
        </motion.div>
      </main>
      <Footer />
      <StickyBar />
    </>
  );
}
