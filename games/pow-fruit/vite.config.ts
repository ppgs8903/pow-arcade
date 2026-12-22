import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";

// Standalone game bundle, one mode per host platform:
//  - web         : dist/             (any static host / GitHub Pages)
//  - reddit      : dist-reddit/      (Devvit webroot; platforms/reddit/)
//  - youtube     : dist-youtube/     (Playables; SDK injected before game code)
//  - crazygames  : dist-crazygames/  (SDK v3 script injected in <head>)
//  - poki        : dist-poki/        (PokiSDK script injected in <head>)
//  - playgama    : dist-playgama/    (Bridge CDN first script +
//                                     playgama-bridge-config.json at root)
//  - gamepix     : dist-gamepix/     (manual-lifecycle config + SDK script)
//  - gamemonetize: dist-gamemonetize/(adapter sets SDK_OPTIONS, loads sdk.js)
// The platform adapter (@pow-arcade/platform) is chosen by VITE_PLATFORM
// from .env.<mode> and dynamically imported, so each bundle only contains
// its own platform code and keys. Portal SDK scripts are injected ONLY in
// their own mode. All asset paths stay relative (base "./") — portals
// serve the game from a sub-path.
const SDK_SCRIPTS: Record<string, string> = {
  youtube: '<script src="https://www.youtube.com/game_api/v1"></script>',
  crazygames: '<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>',
  poki: '<script src="https://game-cdn.poki.com/scripts/v2/poki-sdk.js"></script>',
  playgama: '<script src="https://bridge.playgama.com/v2/stable/playgama-bridge.js"></script>',
  gamepix:
    "<script>window.GamePixConfig = { lifecycle: 'manual' };</script>\n    " +
    '<script src="https://integration.gamepix.com/sdk/v3/gamepix.sdk.js"></script>',
};
const OUT_DIRS: Record<string, string> = {
  reddit: "dist-reddit",
  youtube: "dist-youtube",
  crazygames: "dist-crazygames",
  poki: "dist-poki",
  playgama: "dist-playgama",
  gamepix: "dist-gamepix",
  gamemonetize: "dist-gamemonetize",
};

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    {
      name: "portal-sdk",
      transformIndexHtml(html: string) {
        const sdk = SDK_SCRIPTS[mode];
        if (!sdk) return html;
        return html.replace(
          '<script type="module"',
          `${sdk}\n    <script type="module"`,
        );
      },
      generateBundle() {
        if (mode !== "playgama") return;
        // Bridge reads this from the build root, next to index.html.
        // Source of truth: platforms/playgama/playgama-bridge-config.json
        // (regenerate with Playgama's config editor when adding IAP etc.)
        (this as any).emitFile({
          type: "asset",
          fileName: "playgama-bridge-config.json",
          source: readFileSync(
            new URL("./platforms/playgama/playgama-bridge-config.json", import.meta.url),
            "utf8",
          ),
        });
      },
    },
  ],
  base: "./",
  publicDir: false,
  build: {
    outDir: OUT_DIRS[mode] ?? "dist",
    // Inline images/fonts as before, but keep audio as separate files
    // (portal builds must ship real audio files, not data URIs in JS).
    assetsInlineLimit: (filePath: string) => !/\.(mp3|ogg|wav)$/i.test(filePath),
    rollupOptions: { input: "game.html" },
  },
}));
