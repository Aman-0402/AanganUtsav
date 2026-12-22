import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { recover } from "./recover";

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site under /AanganUtsav/.
  base: command === "build" ? "/AanganUtsav/" : "/",
  plugins: [recover(), 
    react(),
    tailwindcss(),
    {
      name: "csp",
      apply: "build",
      transformIndexHtml: () => [{
        tag: "meta",
        attrs: {
          "http-equiv": "Content-Security-Policy",
          content: "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'",
        },
        injectTo: "head-prepend",
      }],
    },
  ],
  server: {
    port: 5184,
    proxy: {
      "/api": "http://localhost:5185",
    },
  },
}));
