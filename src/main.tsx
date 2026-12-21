import { createRoot } from "react-dom/client";
import App from "./App";
import HeroFrames from "./components/HeroFrames";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <HeroFrames />
  </>,
);
