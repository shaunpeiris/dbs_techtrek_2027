import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site from /<repo-name>/, so deploy.yml sets this
  base: process.env.VITE_BASE_PATH || "/",
  // The server only accepts requests from this port, so never switch to another
  server: { port: 5173, strictPort: true },
  test: { environment: "jsdom", globals: true },
});
