/** Render the game's synthesized BGM + SFX to real audio files (ogg).
 *
 *  Playgama moderation rejects code-synthesized Web Audio (rule 3.3.2):
 *  sound must ship as compressed ogg/mp3 files. This script mirrors the
 *  original GameAudio synth (tone/noise envelopes, 16th-note loop) offline
 *  and encodes the results with ffmpeg into src/assets/audio/.
 *
 *  npm run media:audio
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SR = 44100;
const OUT = join(process.cwd(), "src/assets/audio");
const TMP = join(process.cwd(), ".audio-tmp");
rmSync(TMP, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });

/* ---------- tiny offline synth ---------- */
const buf = (sec) => new Float32Array(Math.ceil(sec * SR));

function tone(b, t0, dur, freq, type, vol = 0.2, slideTo) {
  const i0 = Math.floor(t0 * SR), n = Math.floor(dur * SR);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const f = slideTo ? freq * Math.pow(slideTo / freq, t) : freq;
    phase += f / SR;
    const p = phase % 1;
    let v;
    if (type === "sine") v = Math.sin(2 * Math.PI * p);
    else if (type === "square") v = p < 0.5 ? 1 : -1;
    else if (type === "sawtooth") v = 2 * p - 1;
    else v = 4 * Math.abs(p - 0.5) - 1; // triangle
    // Web Audio exponentialRampToValueAtTime(0.001, t0+dur) from vol
    const g = vol * Math.pow(0.001 / Math.max(vol, 1e-6), t);
    const idx = i0 + i;
    if (idx >= 0 && idx < b.length) b[idx] += v * g;
  }
}

function onePole(b, cutoff, highpass) {
  const a = Math.exp((-2 * Math.PI * cutoff) / SR);
  let y = 0;
  for (let i = 0; i < b.length; i++) {
    y = (1 - a) * b[i] + a * y;
    b[i] = highpass ? b[i] - y : y;
  }
}

function noise(b, t0, dur, vol, freq = 3000, type = "lowpass") {
  const i0 = Math.floor(t0 * SR), n = Math.floor(dur * SR);
  const tmp = new Float32Array(n);
  for (let i = 0; i < n; i++) tmp[i] = Math.random() * 2 - 1;
  if (type === "lowpass") {
    onePole(tmp, freq, false);
    onePole(tmp, freq, false);
  } else if (type === "highpass") {
    onePole(tmp, freq, true);
    onePole(tmp, freq, true);
  } else {
    // bandpass: highpass + lowpass around freq
    onePole(tmp, Math.max(80, freq * 0.5), true);
    onePole(tmp, freq * 1.6, false);
  }
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const g = vol * Math.pow(0.001 / Math.max(vol, 1e-6), t);
    const idx = i0 + i;
    if (idx >= 0 && idx < b.length) b[idx] += tmp[i] * g * 1.6;
  }
}

function master(b) {
  let peak = 0;
  for (const s of b) peak = Math.max(peak, Math.abs(s));
  const norm = peak > 0.98 ? 0.98 / peak : 1;
  for (let i = 0; i < b.length; i++) b[i] = Math.max(-1, Math.min(1, b[i] * 0.92 * norm));
}

function writeWav(file, b) {
  const data = Buffer.alloc(44 + b.length * 2);
  data.write("RIFF", 0);
  data.writeUInt32LE(36 + b.length * 2, 4);
  data.write("WAVEfmt ", 8);
  data.writeUInt32LE(16, 16);
  data.writeUInt16LE(1, 20);
  data.writeUInt16LE(1, 22);
  data.writeUInt32LE(SR, 24);
  data.writeUInt32LE(SR * 2, 28);
  data.writeUInt16LE(2, 32);
  data.writeUInt16LE(16, 34);
  data.write("data", 36);
  data.writeUInt32LE(b.length * 2, 40);
  for (let i = 0; i < b.length; i++) data.writeInt16LE(Math.round(b[i] * 32767), 44 + i * 2);
  writeFileSync(file, data);
}

function encode(name, b) {
  master(b);
  const wav = join(TMP, name + ".wav");
  writeWav(wav, b);
  const mp3 = join(OUT, name + ".mp3");
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", wav, "-c:a", "libmp3lame", "-q:a", "5", mp3]);
  console.log("wrote", mp3, `${(b.length / SR).toFixed(2)}s`);
}

/* ---------- SFX (mirrors GameAudio) ---------- */
const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5, 1568, 1760];

for (let combo = 0; combo < 10; combo++) {
  const b = buf(0.45);
  tone(b, 0, 0.2, 180, "sine", 0.9, 46);
  noise(b, 0, 0.1, 0.5, 2800);
  tone(b, 0, 0.22, SCALE[combo], "square", 0.2);
  encode(`punch_${combo}`, b);
}
{
  const b = buf(0.7);
  tone(b, 0, 0.2, 180, "sine", 0.9, 46);
  noise(b, 0, 0.1, 0.5, 2800);
  tone(b, 0, 0.22, SCALE[9], "square", 0.2);
  tone(b, 0.04, 0.3, 1568, "triangle", 0.3);
  tone(b, 0.1, 0.36, 2093, "triangle", 0.26);
  noise(b, 0, 0.3, 0.3, 5000, "highpass");
  encode("punch_big", b);
}
{
  const b = buf(0.35);
  noise(b, 0, 0.16, 0.5, 6000, "highpass");
  tone(b, 0, 0.14, 1200, "sawtooth", 0.1, 2400);
  encode("slash", b);
}
{
  const b = buf(0.3);
  tone(b, 0, 0.22, 150, "sawtooth", 0.2, 70);
  encode("miss", b);
}
{
  const b = buf(0.7);
  noise(b, 0, 0.55, 0.95, 650);
  tone(b, 0, 0.55, 92, "sine", 0.95, 32);
  encode("boom", b);
}
{
  const b = buf(0.4);
  tone(b, 0, 0.18, 784, "triangle", 0.26);
  tone(b, 0.08, 0.24, 1047, "triangle", 0.22);
  encode("safe", b);
}
{
  const b = buf(0.2);
  tone(b, 0, 0.09, 880, "square", 0.16);
  encode("click", b);
}
{
  const b = buf(1.4);
  tone(b, 0, 0.7, 220, "sawtooth", 0.16, 1760);
  noise(b, 0, 0.7, 0.14, 9000, "highpass");
  [1047, 1319, 1568, 2093].forEach((f, i) => tone(b, 0.55 + i * 0.09, 0.4, f, "square", 0.24));
  encode("fever", b);
}
for (const big of [false, true]) {
  const b = buf(big ? 1.5 : 1.0);
  noise(b, 0, big ? 1.1 : 0.7, big ? 0.34 : 0.22, 1400, "bandpass");
  for (let i = 0; i < (big ? 10 : 6); i++) noise(b, Math.random() * 0.6, 0.07, 0.16, 2000, "bandpass");
  tone(b, 0.1, 0.2, 880, "triangle", 0.1, 1320);
  encode(big ? "cheer_big" : "cheer_small", b);
}
{
  const b = buf(1.1);
  [659, 784, 880, 1047, 1319, 1568].forEach((f, i) => tone(b, i * 0.1, 0.38, f, "square", 0.22));
  encode("clear", b);
}

/* ---------- BGM: 4 bars of 16ths at 138 BPM, one loop per combo tier ---------- */
const BGM_BPM = 138;
const STEP = 60 / BGM_BPM / 4;
const BARS = 4;
const STEPS = BARS * 16;
const LOOP = STEPS * STEP;
const TAIL = 1.2;
const ARP = [440, 523.25, 659.25, 880, 659.25, 523.25, 587.33, 783.99];
const ROOTS = [55, 43.65, 65.41, 49];

for (let tier = 0; tier <= 3; tier++) {
  const b = buf(LOOP + TAIL);
  for (let step = 0; step < STEPS; step++) {
    const t0 = step * STEP;
    const bar = Math.floor(step / 16) % 4;
    const s16 = step % 16;
    if (s16 % 4 === 0) tone(b, t0, 0.16, 150, "sine", 0.95, 42);
    if (s16 === 4 || s16 === 12) noise(b, t0, 0.13, 0.4, 1800, "bandpass");
    if (s16 % 4 === 2) noise(b, t0, 0.05, 0.22, 8000, "highpass");
    if (tier >= 1 && s16 % 2 === 1) noise(b, t0, 0.03, 0.1, 9000, "highpass");
    if (s16 % 2 === 0) {
      const root = ROOTS[bar];
      tone(b, t0, 0.14, root * (s16 === 6 || s16 === 14 ? 1.5 : 1), "sawtooth", 0.3);
      tone(b, t0, 0.1, root * 2, "square", 0.12);
    }
    if (tier >= 2) tone(b, t0, 0.11, ARP[s16 % 8] * (bar === 3 ? 1.189 : 1), "square", 0.09);
    if (tier >= 3 && s16 % 2 === 0) tone(b, t0, 0.09, ARP[(s16 + 4) % 8] * 2, "triangle", 0.08);
    if (bar === 3 && s16 >= 12 && tier >= 1) noise(b, t0, 0.05, 0.16, 3000);
  }
  // wrap the tail back onto the start for a seamless loop
  const loopSamples = Math.round(LOOP * SR);
  const out = b.slice(0, loopSamples);
  for (let i = loopSamples; i < b.length; i++) out[i - loopSamples] += b[i];
  encode(`bgm_${tier}`, out);
}

rmSync(TMP, { recursive: true, force: true });
console.log("Audio rendered to", OUT);
