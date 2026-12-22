/**
 * Reddit subreddit banners (1920x384 desktop, 1080x384 mobile) from the
 * REAL game renderer — round-face boxer + fruits, title only.
 * Run: npm run media:reddit-banner
 */
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

for (const family of ["Arial Rounded MT Bold", "PingFang SC", "sans-serif"]) {
  const p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf";
  if (existsSync(p)) GlobalFonts.registerFromPath(p, family);
}
const g = globalThis as any;
g.window = { innerWidth: 1920, innerHeight: 384, devicePixelRatio: 1, addEventListener() {}, removeEventListener() {} };
g.document = { hidden: false, documentElement: {}, addEventListener() {}, removeEventListener() {} };
g.location = { search: "" };
g.localStorage = { getItem: () => null, setItem() {} };

const { Renderer } = await import("../src/game/renderer");
const { C } = await import("../src/game/constants");

function banner(w: number, h: number, file: string) {
  const canvas: any = createCanvas(w, h);
  const ctx = canvas.getContext("2d");
  const r: any = new Renderer(ctx);
  const u = h / 384;
  // candy pink diagonal stripes like the icon / in-game backdrop
  r.rect(0, 0, w, h, "#ff5fa2");
  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,.18)";
  for (let x = -h; x < w + h; x += 90 * u) {
    ctx.beginPath();
    ctx.moveTo(x, h); ctx.lineTo(x + 45 * u, h); ctx.lineTo(x + 45 * u + h, 0); ctx.lineTo(x + h, 0);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  r.halftone(0, h * 0.68, w, h * 0.32, "rgba(255,210,63,.35)", 30 * u, 5 * u);
  // ground strip
  r.rect(0, h * 0.92, w, h * 0.08, C.lime);
  r.rect(0, h * 0.92, w, 8 * u, C.limeL);

  const boxerX = w - 210 * u;
  r.burst(boxerX, h * 0.52, 215 * u, 175 * u, 14, "rgba(255,210,63,.45)", 0.12);
  r.burst(boxerX, h * 0.52, 165 * u, 132 * u, 14, "rgba(255,255,255,.35)", 0.35);
  // real renderer fruits around the character
  r.fruit("apple", boxerX - (w > 1400 ? 205 : 255) * u, h * 0.22, 44 * u);
  r.fruit("gold", boxerX + 165 * u, h * 0.24, 40 * u);
  r.fruit("orange", 90 * u, h * (w > 1400 ? 0.26 : 0.18), 38 * u);
  r.fruit("grape", 130 * u, h * 0.74, 34 * u);
  // THE character: real boxer() — round face, cat ears, pink headband
  r.boxer(boxerX, h * 0.94, 1.55 * u, "celebrate");

  const txt = (s: string, x: number, y: number, size: number, color: string) => {
    ctx.save();
    ctx.font = `900 ${size}px 'Arial Rounded MT Bold','PingFang SC',sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(4, size / 7);
    ctx.strokeText(s, x, y);
    ctx.fillStyle = color; ctx.fillText(s, x, y);
    ctx.restore();
  };
  // title in the free space left of the character
  const titleCx = (w - 430 * u) / 2 + 40 * u;
  let size = 150 * u;
  const measure = (t: string) => {
    ctx.font = `900 ${size}px 'Arial Rounded MT Bold','PingFang SC',sans-serif`;
    return ctx.measureText(t).width;
  };
  while (measure("POW!") + measure("FRUIT") + 36 * u > w - 470 * u) size *= 0.95;
  const gap = 36 * u, total = measure("POW!") + measure("FRUIT") + gap;
  ctx.save(); ctx.translate(titleCx - total / 2 + measure("POW!") / 2, h * 0.44); ctx.rotate(-0.02);
  txt("POW!", 0, 0, size, "#ff2e88"); ctx.restore();
  ctx.save(); ctx.translate(titleCx + total / 2 - measure("FRUIT") / 2, h * 0.44); ctx.rotate(0.015);
  txt("FRUIT", 0, 0, size, "#7b5cff"); ctx.restore();
  // black badge, yellow text (title style rule)
  const badge = "PUNCH THE FRUIT!";
  ctx.font = `900 ${34 * u}px 'Arial Rounded MT Bold','PingFang SC',sans-serif`;
  const bw = ctx.measureText(badge).width + 44 * u;
  r.rect(titleCx - bw / 2, h * 0.44 + size * 0.62, bw, 52 * u, C.ink);
  txt(badge, titleCx, h * 0.44 + size * 0.62 + 27 * u, 34 * u, "#ffd23f");

  const dir = join(process.cwd(), "platforms/reddit/assets");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, file), canvas.toBuffer("image/png"));
  console.log("wrote", join(dir, file), `${w}x${h}`);
}
banner(1920, 384, "banner-1920x384.png");
banner(1080, 384, "banner-mobile-1080x384.png");
