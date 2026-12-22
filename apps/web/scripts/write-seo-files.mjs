// Generates robots.txt, sitemap.xml and llms.txt into dist/client after the
// Vite build, using the deployed site URL (VITE_SITE_URL) so the files never
// point at a placeholder domain. Run automatically by `npm run build`.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(root, "dist/client");
const siteUrl = (
  process.env.VITE_SITE_URL || "https://ppgs8903.github.io/pow-arcade"
).replace(/\/$/, "");

const blogPosts = [
  { slug: "why-we-built-pow-arcade", title: "Why We Built POW! ARCADE: A Mini-Game Collection, Not Just One Game", description: "The thinking behind POW! ARCADE: 30-second sessions, dopamine through motion and candy color, algorithmic difficulty, real-render promo media.", date: "2026-12-22" },
  { slug: "how-html5-mini-games-make-money", title: "How HTML5 Mini Games Make Money: Portals, Ads and Non-Exclusive Distribution", description: "CrazyGames, Poki, Playgama, GamePix, GameMonetize, Reddit and YouTube Playables revenue shares, ad placement and non-exclusive strategy.", date: "2026-12-22" },
  { slug: "one-codebase-eight-platforms", title: "One Codebase, Eight Platforms: TanStack Start, React, Canvas and a Platform Adapter", description: "One mini game shipped to web, Reddit, YouTube, CrazyGames, Poki, Playgama, GamePix and GameMonetize via a shared PlatformAdapter.", date: "2026-12-22" },
  { slug: "pow-fruit-levels-and-endless-guide", title: "POW! FRUIT Guide: Six Levels, Five Moves and Endless Survival Tips", description: "Six levels, five moves, bomb rules, FEVER combos and endless mode strategy for POW! FRUIT.", date: "2026-12-22" },
];
const lastmod = new Date().toISOString().slice(0, 10);
const pages = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/games/", changefreq: "weekly", priority: "0.9" },
  { path: "/pow-fruit/", changefreq: "weekly", priority: "0.9" },
  // /games/pow-fruit/ (standalone game page) intentionally excluded: it duplicates
  // /pow-fruit/ and has no canonical of its own; Google sitemaps should list
  // only canonical URLs you want indexed.
  { path: "/platforms/", changefreq: "monthly", priority: "0.7" },
  { path: "/how-to-play/", changefreq: "monthly", priority: "0.8" },
  { path: "/faq/", changefreq: "monthly", priority: "0.8" },
  { path: "/blog/", changefreq: "weekly", priority: "0.8" },
  { path: "/privacy/", changefreq: "yearly", priority: "0.3" },
  { path: "/terms/", changefreq: "yearly", priority: "0.3" },
  ...blogPosts.map((p) => ({
    path: `/blog/${p.slug}/`,
    changefreq: "monthly",
    priority: "0.7",
  })),
];

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

const pageImages = {
  "/": [["/og-image.png", "POW! ARCADE mini games collection with featured game POW! FRUIT"]],
  "/pow-fruit/": [["/screenshot-gameplay.png", "POW! FRUIT gameplay: fruit circles, timer rings and FEVER combo in the browser"]],
  "/blog/why-we-built-pow-arcade/": [["/blog/pow-fruit-home.webp", "POW! FRUIT home screen, round-faced cat boxer mascot"]],
  "/blog/how-html5-mini-games-make-money/": [["/blog/pow-fruit-cover.webp", "POW! FRUIT portal cover art for HTML5 game distribution"]],
  "/blog/one-codebase-eight-platforms/": [["/blog/pow-fruit-fever.webp", "POW! FRUIT FEVER mode gameplay"]],
  "/blog/pow-fruit-levels-and-endless-guide/": [["/blog/pow-fruit-endless.webp", "POW! FRUIT endless mode gameplay"]],
};
// No <priority>/<changefreq>: Google ignores both. lastmod + image entries only.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages
  .map((p) => {
    const imgs = (pageImages[p.path] || [])
      .map(([src, cap]) => `<image:image><image:loc>${siteUrl}${src}</image:loc><image:caption>${cap}</image:caption></image:image>`)
      .join("");
    return `  <url><loc>${siteUrl}${p.path}</loc><lastmod>${lastmod}</lastmod>${imgs}</url>`;
  })
  .join("\n")}
</urlset>
`;

const llms = `# POW! ARCADE

> POW! ARCADE is a free online mini-game collection of bite-size browser arcade games with no download and no sign-up. The featured first game, POW! FRUIT （砰砰果拳）, is playable now: tap, mash, hold, swipe and drag fruit circles before their timer rings close, avoid tapping bombs, build combos to trigger FEVER double score, and clear six 30-second levels or an endless survival mode where a constantly draining score reaching zero ends the run. More mini games are coming soon.

## Pages
- [POW! ARCADE home](${siteUrl}/): collection overview plus the playable featured game POW! FRUIT.
- [Mini games collection](${siteUrl}/games/): every game in the collection, playable and coming soon.
- [POW! FRUIT standalone game page](${siteUrl}/games/pow-fruit/): the full-page version of POW! FRUIT, playable without the collection site around it.
- [POW! FRUIT game page](${siteUrl}/pow-fruit/): playable featured game, levels, screenshot and guide summary.\n- [How to play POW! FRUIT](${siteUrl}/how-to-play/): guide to the five moves (tap, mash, hold, swipe, drag), bombs, combos, FEVER, power-ups and endless-mode tips.
- [Where to play](${siteUrl}/platforms/): browser (live), Reddit community r/pow_fruit_dev (live), portal editions in preparation.\n- [FAQ](${siteUrl}/faq/): collection questions — which games are playable, price (free), phone support, levels, power-ups and saves.

## Blog
${blogPosts.map((p) => `- [${p.title}](${siteUrl}/blog/${p.slug}/): ${p.description}`).join("\n")}
- RSS: ${siteUrl}/feed.xml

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
- Community: https://www.reddit.com/r/pow_fruit_dev/ (high scores, feedback, bug reports). Portal editions (CrazyGames, Poki, Playgama, GamePix, GameMonetize, YouTube Playables) are in preparation, not live yet.\n- Roadmap: new mini games join the collection grid as they launch; "coming soon" titles are not playable yet.

## Media
- POW! FRUIT gameplay screenshot: ${siteUrl}/screenshot-gameplay.png
- Social/OG image (1200x630): ${siteUrl}/og-image.png
`;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>POW! ARCADE Blog</title>
<link>${siteUrl}/blog/</link>
<description>Mini game dev notes and HTML5 monetization exploration from POW! ARCADE.</description>
<language>en</language>
${blogPosts.map((p) => `<item><title>${esc(p.title)}</title><link>${siteUrl}/blog/${p.slug}/</link><guid>${siteUrl}/blog/${p.slug}/</guid><pubDate>${new Date(p.date + "T00:00:00Z").toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`).join("\n")}
</channel></rss>
`;

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "robots.txt"), robots);
writeFileSync(resolve(outDir, "sitemap.xml"), sitemap);
writeFileSync(resolve(outDir, "llms.txt"), llms);
writeFileSync(resolve(outDir, "feed.xml"), rss);
console.log(`[seo-files] wrote robots.txt, sitemap.xml, llms.txt for ${siteUrl}`);
