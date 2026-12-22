/**
 * CrazyGames covers (1920x1080, 800x1200, 800x800) from the REAL game
 * renderer — round-face boxer + fruits, title text only (portal rule).
 * Run: npm run media:covers
 */
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

for (const family of ["Arial Rounded MT Bold", "PingFang SC", "sans-serif"]) {
  const p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf";
  if (existsSync(p)) GlobalFonts.registerFromPath(p, family);
}
const g = globalThis as any;
g.window = { innerWidth: 1920, innerHeight: 1080, devicePixelRatio: 1, addEventListener() {}, removeEventListener() {} };
g.document = { hidden: false, documentElement: {}, addEventListener() {}, removeEventListener() {} };
g.location = { search: "" };
g.localStorage = { getItem: () => null, setItem() {} };

const { Renderer } = await import("../src/game/renderer");
const { C } = await import("../src/game/constants");

function cover(w: number, h: number, file: string, playgamaFile?: string) {
  const canvas: any = createCanvas(w, h);
  const ctx = canvas.getContext("2d");
  const r: any = new Renderer(ctx);
  const u = Math.min(w, h) / 800; // design unit
  r.rect(0, 0, w, h, C.cream);
  r.halftone(0, 0, w, h * 0.32, "rgba(255,77,141,.16)", 34 * u, 6 * u);
  r.halftone(0, h * 0.72, w, h * 0.28, "rgba(46,196,230,.28)", 34 * u, 6 * u);
  const cx = w / 2, cy = h * 0.58;
  r.burst(cx, cy, 330 * u, 262 * u, 14, "rgba(255,210,63,.35)", 0.12);
  r.burst(cx, cy, 252 * u, 204 * u, 14, "rgba(255,138,194,.30)", 0.35);
  r.rect(0, h * 0.9, w, h * 0.1, C.lime);
  r.rect(0, h * 0.9, w, 12 * u, C.limeL);
  r.fruit("apple", cx - 300 * u, cy - 190 * u, 52 * u);
  r.fruit("gold", cx + 310 * u, cy - 160 * u, 50 * u);
  r.fruit("orange", cx - 320 * u, cy + 130 * u, 42 * u);
  r.fruit("grape", cx + 300 * u, cy + 150 * u, 44 * u);
  r.fruit("apple", cx + 190 * u, cy - 260 * u, 36 * u);
  // THE character: real boxer() — round face, cat ears, pink headband
  r.boxer(cx, h * 0.92, 2.6 * u, "celebrate");
  const txt = (s: string, x: number, y: number, size: number, color: string) => {
    ctx.save();
    ctx.font = `900 ${size}px 'Arial Rounded MT Bold','PingFang SC',sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(4, size / 7);
    ctx.strokeText(s, x, y);
    ctx.fillStyle = color; ctx.fillText(s, x, y);
    ctx.restore();
  };
  const titleY = h * (w > h ? 0.16 : 0.13);
  // fit "POW! FRUIT" inside 92% of the width, measured with the real font
  let size = 170 * u;
  const measure = (t: string) => {
    ctx.font = `900 ${size}px 'Arial Rounded MT Bold','PingFang SC',sans-serif`;
    return ctx.measureText(t).width;
  };
  while (measure("POW!") + measure("FRUIT") + 40 * u > w * 0.92) size *= 0.95;
  const gap = 40 * u, total = measure("POW!") + measure("FRUIT") + gap;
  ctx.save(); ctx.translate(cx - total / 2 + measure("POW!") / 2, titleY); ctx.rotate(-0.02);
  txt("POW!", 0, 0, size, "#ff2e88"); ctx.restore();
  ctx.save(); ctx.translate(cx + total / 2 - measure("FRUIT") / 2, titleY); ctx.rotate(0.015);
  txt("FRUIT", 0, 0, size, "#7b5cff"); ctx.restore();
  const out = join(process.cwd(), "platforms/crazygames/assets", file);
  mkdirSync(join(process.cwd(), "platforms/crazygames/assets"), { recursive: true });
  writeFileSync(out, canvas.toBuffer("image/png"));
  console.log("wrote", out, `${w}x${h}`);
  if (playgamaFile) {
    const pgOut = join(process.cwd(), "platforms/playgama/assets", playgamaFile);
    mkdirSync(join(process.cwd(), "platforms/playgama/assets"), { recursive: true });
    writeFileSync(pgOut, canvas.toBuffer("image/png"));
    console.log("wrote", pgOut, `${w}x${h}`);
  }
}
cover(1920, 1080, "cover-1920x1080.png", "cover-landscape-1920x1080.png");
cover(800, 1200, "cover-800x1200.png");
cover(800, 800, "cover-800x800.png", "cover-square-800x800.png");
cover(1080, 1920, "cover-1080x1920.png", "cover-portrait-1080x1920.png");
