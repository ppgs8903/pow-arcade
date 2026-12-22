import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// POW! ARCADE collection site. Games are imported from workspace packages
// (games/*) — no forked game source in the site.
// GitHub Pages project sites live under /<repo>/ — set BASE_PATH in CI
// (the deploy workflow derives it from the repository name).
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  base,
  plugins: [
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        // /games/pow-fruit/ is the standalone game build, copied in after
        // the site build by the deploy workflow — not a site route.
        filter: (page) => !page.path.includes("pow-fruit"),
      },
    }),
    viteReact(),
    tailwindcss(),
  ],
});
