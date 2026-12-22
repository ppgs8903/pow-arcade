import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// POW! ARCADE collection site. Games are imported from workspace packages
// (games/*) — no forked game source in the site.
// GitHub Pages project sites live under /<repo>/ — set BASE_PATH in CI
// (the deploy workflow derives it from the repository name).
const base = process.env.BASE_PATH || "/";

const gameDist = resolve(
  fileURLToPath(new URL(".", import.meta.url)),
  "../../games/pow-fruit/dist",
);

/** Dev-only: serve the standalone game build at <base>games/pow-fruit/ so the
 *  home page's Play Stage iframe works under `npm run dev:web`. In production
 *  the deploy workflow copies games/pow-fruit/dist to that same path. */
function serveGameDist(): Plugin {
  const mime: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".json": "application/json",
  };
  return {
    name: "pow-serve-game-dist",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url || "").split("?")[0];
        const prefix = `${base}games/pow-fruit/`;
        if (!url.startsWith(prefix)) return next();
        const rel = decodeURIComponent(url.slice(prefix.length)) || "index.html";
        const file = resolve(gameDist, rel);
        if (
          !file.startsWith(gameDist) ||
          !existsSync(file) ||
          !statSync(file).isFile()
        ) {
          res.statusCode = 404;
          res.setHeader("content-type", "text/plain; charset=utf-8");
          res.end(
            "Game build not found. Run `npm run build:game:pow-fruit:web` first — dev preview of the Play Stage serves games/pow-fruit/dist.",
          );
          return;
        }
        res.setHeader("content-type", mime[extname(file)] || "application/octet-stream");
        res.end(readFileSync(file));
      });
    },
  };
}

export default defineConfig({
  base,
  plugins: [
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        // /games/pow-fruit/ is the standalone game build, copied in after
        // the site build by the deploy workflow — not a site route.
        filter: (page) => !page.path.includes("/games/pow-fruit"),
      },
    }),
    viteReact(),
    tailwindcss(),
    serveGameDist(),
  ],
});
