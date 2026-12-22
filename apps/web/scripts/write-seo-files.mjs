// Generates robots.txt, sitemap.xml and llms.txt into dist/client after the
// Vite build, using the deployed site URL (VITE_SITE_URL) so the files never
// point at a placeholder domain. Run automatically by `npm run build`.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(root, "dist/client");
const siteUrl = (
  process.env.VITE_SITE_URL || "https://example.github.io/pow-arcade"
).replace(/\/$/, "");

const pages = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/games", changefreq: "weekly", priority: "0.9" },
  { path: "/games/pow-fruit/", changefreq: "weekly", priority: "0.9" },
  { path: "/how-to-play", changefreq: "monthly", priority: "0.8" },
  { path: "/faq", changefreq: "monthly", priority: "0.8" },
];

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) =>
      `  <url><loc>${siteUrl}${p.path}</loc><changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`,
  )
  .join("\n")}
</urlset>
`;

const llms = `# POW! ARCADE

> POW! ARCADE is a free online mini-game collection of bite-size browser arcade games with no download and no sign-up. The featured first game, POW! FRUIT （砰砰果拳）, is playable now: tap, mash, hold, swipe and drag fruit circles before their timer rings close, avoid tapping bombs, build combos to trigger FEVER double score, and clear six 30-second levels or an endless survival mode where a constantly draining score reaching zero ends the run. More mini games are coming soon.

## Pages
- [POW! ARCADE home](${siteUrl}/): collection overview plus the playable featured game POW! FRUIT.
- [Mini games collection](${siteUrl}/games): every game in the collection, playable and coming soon.
- [POW! FRUIT standalone game page](${siteUrl}/games/pow-fruit/): the full-page version of POW! FRUIT, playable without the collection site around it.
- [How to play POW! FRUIT](${siteUrl}/how-to-play): guide to the five moves (tap, mash, hold, swipe, drag), bombs, combos, FEVER, power-ups and endless-mode tips.
- [FAQ](${siteUrl}/faq): collection questions — which games are playable, price (free), phone support, levels, power-ups and saves.

## Games
- POW! FRUIT (playable now) — reflex/rhythm arcade. Six levels (Circle Pop, Mash Madness, Hold & Drag, Swipe Slice, Bomb Party, Dopamine Finale) plus endless mode; algorithmic difficulty adjusted by player accuracy; English + Chinese.
- Beat Bakery (coming soon) — one-button rhythm timing mini game: stack cakes on the beat.
- Bubble Pop Panic (coming soon) — match-and-pop puzzle mini game with color chains and combos.
- Star Dash (coming soon) — one-thumb endless runner mini game with 60-second runs.
- Memory Melody (coming soon) — listen-and-repeat music memory mini game.

## Facts
- Price: free. Platform: any modern web browser, portrait touch-first, mouse supported.
- Languages: English (default) and Chinese, switchable in the in-game settings drawer.
- Sessions: about 30 seconds per level, designed for quick breaks.
- Saves: progress, stars and best scores stored locally in the browser.
- Roadmap: new mini games join the collection grid as they launch; "coming soon" titles are not playable yet.

## Media
- POW! FRUIT gameplay screenshot: ${siteUrl}/screenshot-gameplay.png
- Social/OG image (1200x630): ${siteUrl}/og-image.png
`;

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "robots.txt"), robots);
writeFileSync(resolve(outDir, "sitemap.xml"), sitemap);
writeFileSync(resolve(outDir, "llms.txt"), llms);
console.log(`[seo-files] wrote robots.txt, sitemap.xml, llms.txt for ${siteUrl}`);
