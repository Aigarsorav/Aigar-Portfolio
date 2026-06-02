// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// Static-first build. Vercel auto-detects Astro (build `astro build` -> `dist/`),
// so no SSR adapter is needed for v1. React is added as an islands integration;
// Tailwind v4 is wired through the Vite plugin (no tailwind.config.js — tokens
// live in src/styles/global.css under @theme).
// https://astro.build/config
export default defineConfig({
  site: "https://aigarorav.dev",
  output: "static",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
