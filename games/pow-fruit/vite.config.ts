import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Standalone game bundle, one mode per host platform:
//  - web    : dist/         (any static host / GitHub Pages)
//  - reddit : dist-reddit/  (Devvit webroot; see platforms/reddit/README.md)
//  - youtube: dist-youtube/ (Playables bundle; SDK injected before game code)
// The platform adapter (@pow-arcade/platform) is chosen by VITE_PLATFORM
// from .env.<mode> and dynamically imported, so each bundle only contains
// its own platform code and keys.
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    {
      name: "youtube-sdk",
      transformIndexHtml(html: string) {
        if (mode !== "youtube") return html;
        return html.replace(
          '<script type="module"',
          '<script src="https://www.youtube.com/game_api/v1"></script>\n    <script type="module"',
        );
      },
    },
  ],
  base: "./",
  publicDir: false,
  build: {
    outDir: mode === "youtube" ? "dist-youtube" : mode === "reddit" ? "dist-reddit" : "dist",
    assetsInlineLimit: 100000000,
    rollupOptions: { input: "game.html" },
  },
}));
