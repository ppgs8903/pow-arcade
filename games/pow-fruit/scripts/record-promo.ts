/**
 * Record the POW! FRUIT promo video from REAL gameplay.
 *
 * Drives the actual GameEngine + Renderer (src/game/) on a Node canvas
 * (@napi-rs/canvas) at a fixed timestep with a virtual clock. A bot plays
 * through the same public input handlers a player uses
 * (pointerDown/Move/Up): tap, mash, hold, swipe, drag, prop, bomb avoidance.
 * Frames are encoded to H.264 MP4 with ffmpeg; audio is synthesized to match
 * (148 BPM dance loop + punch SFX on real hit events).
 *
 * Run: npm run media:promo   (bundles this file with esbuild, then executes)
 * Outputs: docs/assets/demo.mp4, demo-poster.png,
 *          screenshot-home/gameplay/endless.png (real rendered frames)
 */
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";

/* ---------- fonts: map the game's font stack to local bold fonts ---------- */
const FONT_CANDIDATES: [string, string][] = [
  ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "Arial Rounded MT Bold"],
  ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "PingFang SC"],
  ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "Microsoft YaHei"],
  ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "sans-serif"],
];
for (const [path, family] of FONT_CANDIDATES)
  if (existsSync(path)) GlobalFonts.registerFromPath(path, family);

/* ---------- virtual clock + browser stubs (before importing the engine) ---------- */
let vnowMs = 0;
Object.defineProperty(globalThis, "performance", {
  value: { now: () => vnowMs }, configurable: true,
});
const g = globalThis as any;
g.window = {
  innerWidth: 360, innerHeight: 640, devicePixelRatio: 2,
  addEventListener() {}, removeEventListener() {},
};
g.document = {
  hidden: false, documentElement: {},
  addEventListener() {}, removeEventListener() {},
};
// node >=21 has a global navigator (no vibrate — engine checks before use)
g.location = { search: "" };
g.localStorage = { getItem: () => null, setItem() {} };
g.requestAnimationFrame = () => 0;
g.cancelAnimationFrame = () => {};

const { GameEngine } = await import("../src/game/engine");
const { W, H, C } = await import("../src/game/constants");
const { LEVELS } = await import("../src/game/levels");

const ROOT = join(import.meta.dirname, "..");
const ASSETS = join(ROOT, "docs", "assets");
const FRAMES = "/tmp/pow-promo-frames";
mkdirSync(ASSETS, { recursive: true });
rmSync(FRAMES, { recursive: true, force: true });
mkdirSync(FRAMES, { recursive: true });

const FPS = 30, STEP = 1 / 60;
const TITLE_SEC = 1.2, GAME_SEC = 16, END_SEC = 1.2;
const TOTAL = TITLE_SEC + GAME_SEC + END_SEC;

const canvas: any = createCanvas(720, 1280);
canvas.style = {};
const ctx = canvas.getContext("2d");

const platform: any = {
  id: "web", capabilities: { ads: false, cloudSave: false, leaderboard: false },
  async init() { return { save: null }; },
  firstFrameReady() {}, gameReady() {},
  async save() {}, async submitScore() {}, async logEvent() {},
  async showInterstitialAd() {}, async showRewardedAd() { return false; },
};
const engine: any = new GameEngine(canvas, platform, () => {});
engine.save.unlocked = 6;

/* ---------- HUD / title / end overlays (mirror React chrome styles) ---------- */
function rr(x: number, y: number, w: number, h: number, r: number, fill: string, line?: string, lw = 3) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.stroke(); }
}
function txt(s: string, x: number, y: number, size: number, color: string, align: string = "center", stroke?: string) {
  ctx.save();
  ctx.font = `900 ${size}px 'Arial Rounded MT Bold','PingFang SC',sans-serif`;
  ctx.textAlign = align as any; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = Math.max(3, size / 6); ctx.strokeText(s, x, y); }
  ctx.fillStyle = color; ctx.fillText(s, x, y);
  ctx.restore();
}
function drawHud() {
  const s = engine.state;
  rr(14, 14, 44, 44, 12, "#ffffff", C.ink, 4); txt("‹", 36, 38, 30, C.ink);
  const score = String(Math.max(0, Math.floor(s.score))).padStart(6, "0");
  rr(66, 16, 128, 40, 12, "rgba(25,20,35,.88)", C.ink, 3);
  txt(score, 130, 37, 21, s.mode === "endless" && s.score < 900 ? "#ff4757" : "#ffd23f");
  rr(258, 14, 88, 44, 12, s.combo >= 10 ? "#ff8a3d" : "#ff4d8d", C.ink, 4);
  txt("×" + s.combo, 302, 37, 23, "#ffffff");
  // fever bar
  rr(14, 66, 332, 15, 8, "rgba(25,20,35,.45)");
  const pct = s.fever > 0 ? s.fever / 6 : s.feverMeter / 100;
  if (pct > 0.01) rr(14, 66, Math.max(15, 332 * pct), 15, 8, s.fever > 0 ? "#ffd23f" : "#ff4d8d");
  txt(s.fever > 0 ? "FEVER!" : "FEVER", W / 2, 74, 11, "#ffffff", "center", C.ink);
  if (s.mode === "endless") txt("∞ " + Math.floor(engine.elapsed()) + "s", 340, 74, 11, "#ffffff", "right", C.ink);
  // progress / endless gauge
  const prog = s.mode === "endless" ? Math.min(1, s.score / 6000)
    : Math.min(1, engine.elapsed() / LEVELS[s.level].dur);
  rr(14, 86, 332, 7, 4, "rgba(25,20,35,.35)");
  if (prog > 0.01) rr(14, 86, Math.max(7, 332 * prog), 7, 4,
    s.mode === "endless" ? (s.score < 900 ? "#ff4757" : "#57cc5e") : "#ffffff");
  const chips: [string, string][] = [];
  if (s.slow > 0) chips.push([`SLOW ${Math.ceil(s.slow)}s`, "#2ec4e6"]);
  if (s.double > 0) chips.push([`DOUBLE ${Math.ceil(s.double)}s`, "#ff8a3d"]);
  if (s.shield) chips.push(["SHIELD", "#7b5cff"]);
  let cx = 14;
  for (const [label, col] of chips) {
    const w = 26 + label.length * 8.5;
    rr(cx, 100, w, 26, 13, col, C.ink, 3); txt(label, cx + w / 2, 114, 14, "#ffffff");
    cx += w + 6;
  }
}
function drawTitle(endCard = false) {
  ctx.save();
  ctx.translate(W / 2, 128); ctx.rotate(-0.03);
  txt("POW!", 0, 0, 76, "#ff2e88", "center", C.ink);
  ctx.restore();
  ctx.save();
  ctx.translate(W / 2, 198); ctx.rotate(0.02);
  txt("FRUIT", 0, 0, 64, "#7b5cff", "center", C.ink);
  ctx.restore();
  rr(W / 2 - 118, 238, 236, 34, 17, C.ink);
  txt(endCard ? "PLAY FREE IN YOUR BROWSER" : "PUNCH THE FRUIT!", W / 2, 256, endCard ? 15 : 18, "#ffd23f");
  if (!endCard) {
    rr(52, 540, 118, 52, 16, "#ff2e88", C.ink, 4); txt("START", 111, 567, 22, "#ffffff");
    rr(190, 540, 118, 52, 16, "#7b5cff", C.ink, 4); txt("∞ ENDLESS", 249, 567, 19, "#ffffff");
  }
}

/* ---------- bot: plays via the real pointer handlers ---------- */
interface BotAction { at: number; fn: () => void }
const actions: BotAction[] = [];
const handled = new WeakSet<object>();
const kindsSeen = new Set<string>();
let nextPointerId = 1;
const hitEvents: { t: number; combo: number; big: boolean }[] = [];
const feverEvents: number[] = [];
const crowdEvents: number[] = [];
let lastHits = 0, lastFever = 0, lastCrowd = 0;

function schedule(at: number, fn: () => void) { actions.push({ at, fn }); }

function botThink(now: number) {
  for (const t of engine.getTargets()) {
    if (t.done || handled.has(t)) continue;
    const age = now - t.born;
    if (t.kind === "bomb") { handled.add(t); kindsSeen.add("bomb(avoided)"); continue; }
    if (age < 0.28) continue; // human-ish reaction time
    handled.add(t); kindsSeen.add(t.kind);
    const id = nextPointerId++;
    if (t.kind === "tap" || t.kind === "prop") {
      schedule(now + 0.05, () => { engine.pointerDown(t.x, t.y, id); engine.pointerUp(id); });
    } else if (t.kind === "mash") {
      for (let i = 0; i < t.need; i++)
        schedule(now + 0.05 + i * 0.17, () => { engine.pointerDown(t.x, t.y, id); engine.pointerUp(id); });
    } else if (t.kind === "hold") {
      schedule(now + 0.05, () => engine.pointerDown(t.x, t.y, id));
      schedule(now + 0.05 + (t.holdNeed || 0.45) + 0.25, () => engine.pointerUp(id));
    } else if (t.kind === "swipe") {
      const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]][t.dir];
      schedule(now + 0.05, () => engine.pointerDown(t.x, t.y, id));
      for (let i = 1; i <= 4; i++)
        schedule(now + 0.05 + i * 0.045, () =>
          engine.pointerMove(t.x + dirs[0] * 18 * i, t.y + dirs[1] * 18 * i, id));
      schedule(now + 0.3, () => engine.pointerUp(id));
    } else if (t.kind === "drag") {
      const sx = t.x, sy = t.y, dx = t.dest.x, dy = t.dest.y;
      schedule(now + 0.05, () => engine.pointerDown(sx, sy, id));
      for (let i = 1; i <= 10; i++)
        schedule(now + 0.05 + i * 0.05, () =>
          engine.pointerMove(sx + (dx - sx) * i / 10, sy + (dy - sy) * i / 10, id));
      schedule(now + 0.6, () => engine.pointerUp(id));
    }
  }
}

/* ---------- simulation ---------- */
const log: string[] = [];
let frameIdx = 0;
let posterFrame = -1, gameplayShot = -1;
const totalSteps = Math.round(TOTAL / STEP);

engine.state.state = "home";
let started = false, ended = false;

for (let step = 0; step <= totalSteps; step++) {
  const t = step * STEP;
  vnowMs = t * 1000;
  if (!started && t >= TITLE_SEC) {
    started = true;
    engine.startLevel(5); // Dopamine Finale: all mechanics, 148 BPM
  }
  if (started && !ended && t >= TITLE_SEC + GAME_SEC) {
    ended = true;
    engine.goHome();
  }
  if (started && !ended) botThink(engine.now());
  const now = engine.now();
  for (let i = actions.length - 1; i >= 0; i--)
    if (actions[i].at <= now) { const a = actions.splice(i, 1)[0]; a.fn(); }
  engine.update();

  // event tracking for audio + verification log
  const s = engine.state;
  if (s.hits > lastHits) {
    hitEvents.push({ t, combo: s.combo, big: s.combo > 0 && s.combo % 5 === 0 });
    lastHits = s.hits;
  }
  if (s.fever > 0 && lastFever === 0) feverEvents.push(t);
  lastFever = s.fever;
  if (s.crowdStage > lastCrowd) { crowdEvents.push(t); lastCrowd = s.crowdStage; }
  if (step % 60 === 0)
    log.push(`t=${t.toFixed(1)}s state=${s.state} score=${Math.floor(s.score)} combo=${s.combo} ` +
      `maxCombo=${s.maxCombo} fever=${s.fever.toFixed(1)} meter=${Math.round(s.feverMeter)} ` +
      `crowd=${s.crowdStage} targets=${s.targets.map((x: any) => x.kind).join(",")}`);

  if (step % 2 === 0) { // render at 30fps
    engine.render();
    if (!started) drawTitle(false);
    else if (ended) drawTitle(true);
    else drawHud();
    const png = canvas.toBuffer("image/png");
    writeFileSync(join(FRAMES, `f${String(frameIdx).padStart(4, "0")}.png`), png);
    if (posterFrame < 0 && s.fever > 0 && s.crowdStage >= 1 && s.score >= 20000 && s.targets.length >= 2) {
      posterFrame = frameIdx;
      writeFileSync(join(ASSETS, "demo-poster.png"), png);
      writeFileSync(join(ASSETS, "screenshot-gameplay.png"), png);
      writeFileSync(join(ROOT, "..", "..", "apps", "web", "public", "screenshot-gameplay.png"), png);
      gameplayShot = frameIdx;
    }
    if (frameIdx === Math.round(0.8 * FPS))
      writeFileSync(join(ASSETS, "screenshot-home.png"), png);
    frameIdx++;
  }
}
if (posterFrame < 0) throw new Error("FEVER never triggered — bot/gameplay problem, not shipping fake poster");
console.log(log.join("\n"));
console.log("kinds played:", [...kindsSeen].join(", "));
console.log("hits:", hitEvents.length, "fever at:", feverEvents.map(x => x.toFixed(1)).join(","),
  "crowd at:", crowdEvents.map(x => x.toFixed(1)).join(","),
  "final score:", Math.floor(engine.state.score), "maxCombo:", engine.state.maxCombo);

/* ---------- endless screenshot: separate real endless run ---------- */
{
  vnowMs = 0; actions.length = 0; lastHits = 0;
  // clear timestamped FX from the previous run (clock resets to 0)
  Object.assign(engine.state, { ripples: [], impacts: [], floaters: [], particles: [],
    halves: [], confetti: [], banner: null, praise: null, duckT: -9,
    punch: { L: { t: -9, target: null }, R: { t: -9, target: null } } });
  engine.startEndless();
  let shot = false;
  for (let step = 0; step < 60 * 14 && !shot; step++) {
    vnowMs = step * STEP * 1000;
    botThink(engine.now());
    const now = engine.now();
    for (let i = actions.length - 1; i >= 0; i--)
      if (actions[i].at <= now) { const a = actions.splice(i, 1)[0]; a.fn(); }
    engine.update();
    if (step % 120 === 0) console.log(`endless t=${engine.elapsed().toFixed(1)} state=${engine.state.state} score=${Math.floor(engine.state.score)} combo=${engine.state.combo} targets=${engine.state.targets.length}`);
    if (step % 2 === 0) {
      engine.render(); drawHud();
      const s2 = engine.state;
      const bannerGone = !s2.banner || engine.now() - s2.banner.t > 1.1;
      if (engine.elapsed() > 8 && s2.targets.length >= 1 && s2.combo >= 10 && bannerGone) {
        writeFileSync(join(ASSETS, "screenshot-endless.png"), canvas.toBuffer("image/png"));
        shot = true;
        console.log(`endless shot: t=${engine.elapsed().toFixed(1)}s score=${Math.floor(engine.state.score)} combo=${engine.state.combo}`);
      }
    }
  }
  if (!shot) throw new Error("endless screenshot conditions never met");
}

/* ---------- audio: synth BGM (148 BPM) + SFX on real hit events ---------- */
function synthAudio(path: string) {
  const SR = 44100, dur = TOTAL + 0.3, n = Math.floor(SR * dur);
  const buf = new Float32Array(n);
  let seed = 42;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const add = (t0: number, len: number, fn: (dt: number) => number) => {
    const i0 = Math.floor(t0 * SR), i1 = Math.min(n, i0 + Math.floor(len * SR));
    for (let i = i0; i < i1; i++) buf[i] += fn((i - i0) / SR);
  };
  const tone = (t0: number, freq: number, len: number, vol: number, type = "sine", slideTo?: number) =>
    add(t0, len, (dt) => {
      const f = slideTo ? freq * Math.pow(slideTo / freq, dt / len) : freq;
      const ph = 2 * Math.PI * f * dt;
      const w = type === "square" ? Math.sign(Math.sin(ph)) * 0.6
        : type === "saw" ? ((ph / (2 * Math.PI)) % 1) * 2 - 1 : Math.sin(ph);
      return w * vol * Math.exp(-dt * 6);
    });
  const noise = (t0: number, len: number, vol: number, hp = false) => {
    let prev = 0;
    add(t0, len, (dt) => {
      const w = rnd() * 2 - 1;
      const v = hp ? w - prev : (w + prev) / 2; prev = w;
      return v * vol * Math.exp(-dt * 18);
    });
  };
  // title jingle
  [659, 784, 880, 1047].forEach((f, i) => tone(0.1 + i * 0.11, f, 0.3, 0.16, "square"));
  // BGM during gameplay, layers by combo at that time (approx via hit events)
  const bpm = LEVELS[5].bpm, stepSec = 60 / bpm / 4;
  const BASS = [55, 43.65, 65.41, 49];
  const ARP = [440, 523.25, 659.25, 880, 659.25, 523.25, 587.33, 783.99];
  const comboAt = (t: number) => {
    let c = 0; for (const h of hitEvents) { if (h.t <= t) c = h.combo; else break; } return c;
  };
  for (let stepIdx = 0; ; stepIdx++) {
    const t0 = TITLE_SEC + 0.05 + stepIdx * stepSec;
    if (t0 > TITLE_SEC + GAME_SEC) break;
    const bar = Math.floor(stepIdx / 16) % 4, s16 = stepIdx % 16;
    const combo = comboAt(t0), tier = combo >= 20 ? 3 : combo >= 12 ? 2 : combo >= 6 ? 1 : 0;
    if (s16 % 4 === 0) tone(t0, 150, 0.16, 0.5, "sine", 42);
    if (s16 === 4 || s16 === 12) noise(t0, 0.13, 0.2);
    if (s16 % 4 === 2) noise(t0, 0.05, 0.12, true);
    if (tier >= 1 && s16 % 2 === 1) noise(t0, 0.03, 0.05, true);
    if (s16 % 2 === 0) {
      const root = BASS[bar] * (s16 === 6 || s16 === 14 ? 1.5 : 1);
      tone(t0, root, 0.14, 0.16, "saw"); tone(t0, root * 2, 0.1, 0.06, "square");
    }
    if (tier >= 2) tone(t0, ARP[s16 % 8] * (bar === 3 ? 1.189 : 1), 0.11, 0.05, "square");
    if (tier >= 3 && s16 % 2 === 0) tone(t0, ARP[(s16 + 4) % 8] * 2, 0.09, 0.04);
  }
  // punch SFX on real hits (pitch rises with combo, like GameAudio.sfxPunch)
  const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5, 1568, 1760];
  for (const h of hitEvents) {
    tone(h.t, 180, 0.2, 0.45, "sine", 46);
    noise(h.t, 0.1, 0.25);
    tone(h.t, SCALE[Math.min(h.combo, 9)], 0.22, 0.1, "square");
    if (h.big) { tone(h.t + 0.04, 1568, 0.3, 0.15); tone(h.t + 0.1, 2093, 0.36, 0.13); }
  }
  for (const t of feverEvents) {
    tone(t, 220, 0.7, 0.1, "saw", 1760);
    [1047, 1319, 1568, 2093].forEach((f, i) => tone(t + 0.55 + i * 0.09, f, 0.4, 0.12, "square"));
  }
  for (const t of crowdEvents) for (let i = 0; i < 8; i++) noise(t + rnd() * 0.6, 0.09, 0.08);
  // end jingle
  [659, 784, 880, 1047, 1319, 1568].forEach((f, i) =>
    tone(TITLE_SEC + GAME_SEC + 0.1 + i * 0.1, f, 0.38, 0.12, "square"));
  // normalize + write WAV
  let peak = 0; for (const v of buf) peak = Math.max(peak, Math.abs(v));
  const gain = peak > 0 ? 0.89 / peak : 1;
  const pcm = Buffer.alloc(44 + n * 2);
  pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + n * 2, 4); pcm.write("WAVEfmt ", 8);
  pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(1, 22);
  pcm.writeUInt32LE(SR, 24); pcm.writeUInt32LE(SR * 2, 28); pcm.writeUInt16LE(2, 32);
  pcm.writeUInt16LE(16, 34); pcm.write("data", 36); pcm.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++)
    pcm.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(buf[i] * gain * 32767))), 44 + i * 2);
  writeFileSync(path, pcm);
}
const wav = "/tmp/pow-promo.wav";
synthAudio(wav);

execFileSync("ffmpeg", ["-y", "-framerate", String(FPS), "-i", join(FRAMES, "f%04d.png"),
  "-i", wav, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "26", "-preset", "slow",
  "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart",
  join(ASSETS, "demo.mp4")], { stdio: "inherit" });
console.log(`done: ${frameIdx} frames, ${TOTAL.toFixed(1)}s, poster/gameplay frame ${gameplayShot}`);
