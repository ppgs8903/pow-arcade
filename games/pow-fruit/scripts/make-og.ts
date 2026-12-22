/**
 * Regenerate public/og-image.png (1200x630) with the REAL game renderer:
 * round-face boxer character, fruits, halftone/burst from src/game/renderer.ts
 * on @napi-rs/canvas. No hand-drawn/PIL character.
 * Run: npm run media:og
 */
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

for (const family of ["Arial Rounded MT Bold", "PingFang SC", "Microsoft YaHei", "sans-serif"]) {
  const p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf";
  if (existsSync(p)) GlobalFonts.registerFromPath(p, family);
}
const g = globalThis as any;
g.window = { innerWidth: 1200, innerHeight: 630, devicePixelRatio: 1, addEventListener() {}, removeEventListener() {} };
g.document = { hidden: false, documentElement: {}, addEventListener() {}, removeEventListener() {} };
g.location = { search: "" };
g.localStorage = { getItem: () => null, setItem() {} };

const { Renderer } = await import("../src/game/renderer");
const { C } = await import("../src/game/constants");

const canvas: any = createCanvas(1200, 630);
const ctx = canvas.getContext("2d");
const r: any = new Renderer(ctx);

// background: cream + renderer halftone/burst (same art language as home scene)
r.rect(0, 0, 1200, 630, C.cream);
r.halftone(0, 0, 1200, 240, "rgba(255,77,141,.16)", 26, 4.5);
r.halftone(0, 470, 1200, 160, "rgba(46,196,230,.28)", 26, 4.5);
r.burst(880, 315, 300, 238, 14, "rgba(255,210,63,.35)", 0.12);
r.burst(880, 315, 225, 182, 14, "rgba(255,138,194,.30)", 0.35);
// stage floor strip
r.rect(0, 560, 1200, 70, C.lime);
r.rect(0, 560, 1200, 10, C.limeL);

// real renderer fruits around the character
r.fruit("apple", 648, 150, 44);
r.fruit("gold", 1108, 138, 42);
r.fruit("orange", 632, 478, 34);
r.fruit("grape", 1116, 408, 36);
r.fruit("apple", 756, 92, 30);

// THE character: real boxer() — round ellipse face, cat ears, pink headband
r.boxer(880, 596, 2.25, "celebrate");

// left copy: collection branding
function txt(s: string, x: number, y: number, size: number, color: string, align = "left", stroke?: string) {
  ctx.save();
  ctx.font = `900 ${size}px 'Arial Rounded MT Bold','PingFang SC',sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = Math.max(4, size / 7); ctx.strokeText(s, x, y); }
  ctx.fillStyle = color; ctx.fillText(s, x, y);
  ctx.restore();
}
ctx.save(); ctx.translate(66, 118); ctx.rotate(-0.025); txt("POW!", 0, 0, 118, "#ff2e88", "left", C.ink); ctx.restore();
ctx.save(); ctx.translate(66, 232); ctx.rotate(0.015); txt("ARCADE", 0, 0, 104, "#7b5cff", "left", C.ink); ctx.restore();
txt("FREE ONLINE MINI GAMES COLLECTION", 70, 316, 30, C.ink);
// featured game card
r.rr(66, 352, 545, 96, 20, "#ffffff", C.ink, 5);
r.fruit("apple", 126, 400, 34);
txt("FEATURED: POW! FRUIT", 176, 382, 31, "#ff2e88");
txt("Tap · Mash · Hold · Swipe · Dodge bombs", 176, 424, 20, C.ink);
// badge
r.rr(66, 478, 545, 58, 29, C.ink);
txt("FREE · NO DOWNLOAD · PLAY IN BROWSER", 338, 508, 22, C.yellow, "center");

const out = join(import.meta.dirname, "..", "..", "..", "apps", "web", "public", "og-image.png");
writeFileSync(out, canvas.toBuffer("image/png"));
console.log("og-image.png written 1200x630");
