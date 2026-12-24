import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Vercel serves from the domain root; GitHub Pages serves this repo under /Portfolio/.
  base: process.env.GITHUB_PAGES === "true" ? "/Portfolio/" : "/",
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    allowedHosts: true
  },
  preview: {
    host: "0.0.0.0",
    allowedHosts: true
  }
});
