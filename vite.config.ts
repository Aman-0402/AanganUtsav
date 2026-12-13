import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site under /AanganUtsav/.
  base: command === "build" ? "/AanganUtsav/" : "/",
  plugins: [react(), tailwindcss()],
  server: { port: 5184 },
}));
