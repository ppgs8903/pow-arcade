/** BGM + SFX played from real audio files (mp3), decoded once through
 *  Web Audio buffers. Files live in src/assets/audio and are rendered
 *  offline by scripts/render-audio.mjs (`npm run media:audio`) — portal
 *  moderation (Playgama 3.3.2) rejects code-synthesized tones.
 *  BGM: four loop files (combo tiers 0-3) at 138 BPM, played with
 *  playbackRate = bpm / 138 so each level keeps its own tempo. */

import bgm_0Url from "../assets/audio/bgm_0.mp3";
import bgm_1Url from "../assets/audio/bgm_1.mp3";
import bgm_2Url from "../assets/audio/bgm_2.mp3";
import bgm_3Url from "../assets/audio/bgm_3.mp3";
import boomUrl from "../assets/audio/boom.mp3";
import cheer_bigUrl from "../assets/audio/cheer_big.mp3";
import cheer_smallUrl from "../assets/audio/cheer_small.mp3";
import clearUrl from "../assets/audio/clear.mp3";
import clickUrl from "../assets/audio/click.mp3";
import feverUrl from "../assets/audio/fever.mp3";
import missUrl from "../assets/audio/miss.mp3";
import punch_0Url from "../assets/audio/punch_0.mp3";
import punch_1Url from "../assets/audio/punch_1.mp3";
import punch_2Url from "../assets/audio/punch_2.mp3";
import punch_3Url from "../assets/audio/punch_3.mp3";
import punch_4Url from "../assets/audio/punch_4.mp3";
import punch_5Url from "../assets/audio/punch_5.mp3";
import punch_6Url from "../assets/audio/punch_6.mp3";
import punch_7Url from "../assets/audio/punch_7.mp3";
import punch_8Url from "../assets/audio/punch_8.mp3";
import punch_9Url from "../assets/audio/punch_9.mp3";
import punch_bigUrl from "../assets/audio/punch_big.mp3";
import safeUrl from "../assets/audio/safe.mp3";
import slashUrl from "../assets/audio/slash.mp3";

/** name -> URL (Vite emits files; the single-file build inlines them as
 *  data URLs via the esbuild .mp3 dataurl loader). */
const URLS: Record<string, string> = {
  bgm_0: bgm_0Url,
  bgm_1: bgm_1Url,
  bgm_2: bgm_2Url,
  bgm_3: bgm_3Url,
  boom: boomUrl,
  cheer_big: cheer_bigUrl,
  cheer_small: cheer_smallUrl,
  clear: clearUrl,
  click: clickUrl,
  fever: feverUrl,
  miss: missUrl,
  punch_0: punch_0Url,
  punch_1: punch_1Url,
  punch_2: punch_2Url,
  punch_3: punch_3Url,
  punch_4: punch_4Url,
  punch_5: punch_5Url,
  punch_6: punch_6Url,
  punch_7: punch_7Url,
  punch_8: punch_8Url,
  punch_9: punch_9Url,
  punch_big: punch_bigUrl,
  safe: safeUrl,
  slash: slashUrl,
};

const BGM_BASE_BPM = 138;

export class GameAudio {
  ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private loadPromise: Promise<void> | null = null;
  muted = false;
  /** Platform-level audio switch (e.g. YouTube / Playgama system setting). */
  platformEnabled = true;

  private bgmSrc: AudioBufferSourceNode | null = null;
  private bgmGain: GainNode | null = null;
  private bgmTier = 0;
  private bgmBpm = BGM_BASE_BPM;
  private bgmStart = 0;
  private bgmWanted = false;

  setMuted(muted: boolean) {
    this.muted = muted;
    this.applyGain();
  }
  setPlatformEnabled(enabled: boolean) {
    this.platformEnabled = enabled;
    this.applyGain();
  }
  private applyGain() {
    if (this.master) this.master.gain.value = this.muted || !this.platformEnabled ? 0 : 0.92;
  }
  resume() { if (this.ctx?.state === "suspended") void this.ctx.resume(); }
  suspend() { if (this.ctx?.state === "running") void this.ctx.suspend(); }
  now() { return this.ctx ? this.ctx.currentTime : performance.now() / 1000; }

  ensure(canResume = true) {
    if (this.ctx) {
      if (this.ctx.state === "suspended" && canResume) void this.ctx.resume();
      return;
    }
    const Ctx = window.AudioContext || (window as any).webkitAudioContext;
    if (!Ctx) return;
    this.ctx = new Ctx();
    this.master = this.ctx.createGain();
    this.applyGain();
    this.master.connect(this.ctx.destination);
    void this.loadAll();
  }

  /** Fetch + decode every audio file once. */
  private loadAll(): Promise<void> {
    if (this.loadPromise) return this.loadPromise;
    const ctx = this.ctx!;
    this.loadPromise = Promise.all(
      Object.entries(URLS).map(async ([name, url]) => {
        try {
          const res = await fetch(url);
          const data = await res.arrayBuffer();
          const buf = await ctx.decodeAudioData(data);
          this.buffers.set(name, buf);
        } catch { /* missing/corrupt asset: skip that sound */ }
      }),
    ).then(() => {
      if (this.bgmWanted) this.startBgmNow();
    });
    return this.loadPromise;
  }

  private play(name: string, rate = 1, vol = 1) {
    const ctx = this.ctx;
    const buf = this.buffers.get(name);
    if (!ctx || !buf || !this.master) return;
    if (ctx.state === "suspended") return; // paused / hidden: stay silent
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    const g = ctx.createGain();
    g.gain.value = vol;
    src.connect(g);
    g.connect(this.master);
    src.start();
  }

  /* ---------- BGM ---------- */
  startBgm(bpm: number, tier = 0) {
    this.bgmWanted = true;
    this.bgmBpm = bpm || BGM_BASE_BPM;
    this.bgmTier = tier;
    if (this.ctx && this.buffers.size > 0) this.startBgmNow();
  }

  private startBgmNow() {
    const ctx = this.ctx;
    if (!ctx || !this.bgmWanted) return;
    this.stopBgmSource();
    const name = `bgm_${this.bgmTier}`;
    const buf = this.buffers.get(name) ?? this.buffers.get("bgm_0");
    if (!buf) return;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.playbackRate.value = this.bgmBpm / BGM_BASE_BPM;
    const g = ctx.createGain();
    g.gain.value = 0.8;
    src.connect(g);
    g.connect(this.master!);
    src.start();
    this.bgmSrc = src;
    this.bgmGain = g;
    this.bgmStart = ctx.currentTime;
  }

  private stopBgmSource() {
    try { this.bgmSrc?.stop(); } catch { /* already stopped */ }
    this.bgmSrc?.disconnect();
    this.bgmGain?.disconnect();
    this.bgmSrc = null;
    this.bgmGain = null;
  }

  setBgmTier(tier: number) {
    if (!this.bgmWanted || tier === this.bgmTier) return;
    const ctx = this.ctx;
    const prev = this.bgmTier;
    this.bgmTier = tier;
    if (!ctx || !this.bgmSrc) return;
    const buf = this.buffers.get(`bgm_${tier}`) ?? this.buffers.get("bgm_0");
    if (!buf) { this.bgmTier = prev; return; }
    // keep the beat: swap loops at the same playback offset
    const rate = this.bgmBpm / BGM_BASE_BPM;
    const offset = ((ctx.currentTime - this.bgmStart) * rate) % buf.duration;
    this.stopBgmSource();
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.playbackRate.value = rate;
    const g = ctx.createGain();
    g.gain.value = 0.8;
    src.connect(g);
    g.connect(this.master!);
    src.start(0, offset);
    this.bgmSrc = src;
    this.bgmGain = g;
    this.bgmStart = ctx.currentTime - offset / rate;
  }

  stopBgm() {
    this.bgmWanted = false;
    this.stopBgmSource();
  }

  /* ---------- SFX ---------- */
  sfxPunch(combo: number, big?: boolean) {
    if (big) this.play("punch_big");
    else this.play(`punch_${Math.min(Math.max(combo, 0), 9)}`);
  }
  sfxSlash() { this.play("slash"); }
  sfxMiss() { this.play("miss"); }
  sfxBoom() { this.play("boom"); }
  sfxSafe() { this.play("safe"); }
  sfxClick() { this.play("click"); }
  sfxFever() { this.play("fever"); }
  sfxCheer(big?: boolean) { this.play(big ? "cheer_big" : "cheer_small"); }
  sfxClear() { this.play("clear"); }
}
