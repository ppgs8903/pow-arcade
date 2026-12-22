import type { PlatformAdapter, PlatformHooks, PlatformInit } from "./types";

/** Playgama Bridge v2 adapter (one SDK, 20+ portals).
 *  Docs: https://wiki.playgama.com/playgama/bridge-sdk
 *  The CDN script (https://bridge.playgama.com/v2/stable/playgama-bridge.js,
 *  the officially recommended install) is injected as the first script by
 *  the playgama build mode, and playgama-bridge-config.json is emitted at
 *  the build root next to index.html (see vite.config.ts).
 *  Honored here: initialize() awaited before any API; platform.language;
 *  progress ONLY through bridge.storage (never localStorage — moderation
 *  requirement); sendMessage('game_ready') once interactive; pause/audio
 *  state events wired to the engine; interstitials at natural breaks
 *  (mandatory for revenue share); rewarded granted only on the 'rewarded'
 *  state. Outside a portal Bridge runs in mock mode with safe defaults. */
declare const bridge: any;

export class PlaygamaPlatform implements PlatformAdapter {
  constructor(private saveKey: string) {}
  readonly id = "playgama" as const;
  readonly capabilities = { ads: true, rewarded: true, cloudSave: true, leaderboard: false };
  private hooks: PlatformHooks | null = null;
  private ready = false;
  private memorySave: string | null = null;

  private get b() { return typeof bridge !== "undefined" ? bridge : null; }

  async init(hooks: PlatformHooks): Promise<PlatformInit> {
    this.hooks = hooks;
    const b = this.b;
    if (!b) return { save: null, language: navigator.language };
    try {
      await b.initialize();
      this.ready = true;
      const ev = b.EVENT_NAME ?? {};
      try {
        b.platform.on(ev.PAUSE_STATE_CHANGED ?? "pause_state_changed",
          (isPaused: boolean) => { if (isPaused) hooks.onPause(); else hooks.onResume(); });
        b.platform.on(ev.AUDIO_STATE_CHANGED ?? "audio_state_changed",
          (isEnabled: boolean) => hooks.onAudioEnabledChange(!!isEnabled));
        if (typeof b.platform.isAudioEnabled === "boolean")
          hooks.onAudioEnabledChange(b.platform.isAudioEnabled);
        // an interstitial may already be open at startup: mute + pause now
        if (b.advertisement?.interstitialState === "opened") {
          hooks.onAudioEnabledChange(false); hooks.onPause();
        }
      } catch { /* events optional in mock mode */ }
      let save: string | null = null;
      try {
        const data = await b.storage.get(this.saveKey);
        save = typeof data === "string" && data !== "" ? data : null;
      } catch { save = null; }
      this.memorySave = save;
      return { save, language: b.platform?.language || navigator.language };
    } catch {
      return { save: null, language: navigator.language };
    }
  }
  firstFrameReady() {}
  gameReady() {
    try { this.b?.platform.sendMessage("game_ready"); } catch { /* noop */ }
  }
  async save(data: string) {
    this.memorySave = data;
    if (!this.ready) return;
    try { await this.b.storage.set(this.saveKey, data); } catch { /* best effort */ }
  }
  async submitScore(_score: number) { /* leaderboards need config entries; not set up */ }
  async logEvent(name: string, params?: Record<string, number | boolean | string>) {
    try { this.b?.analytics?.sendEvent?.(name, params); } catch { /* optional */ }
  }
  private adState(kind: "interstitial" | "rewarded"): Promise<boolean> {
    const b = this.b;
    const adv = b?.advertisement;
    if (!this.ready || !adv) return Promise.resolve(false);
    const supported = kind === "interstitial" ? adv.isInterstitialSupported : adv.isRewardedSupported;
    if (supported === false) return Promise.resolve(false);
    const ev = b.EVENT_NAME ?? {};
    const eventName = kind === "interstitial"
      ? (ev.INTERSTITIAL_STATE_CHANGED ?? "interstitial_state_changed")
      : (ev.REWARDED_STATE_CHANGED ?? "rewarded_state_changed");
    return new Promise((resolve) => {
      let rewarded = false;
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        this.hooks?.onAudioEnabledChange(true);
        this.hooks?.onResume();
        resolve(rewarded);
      };
      try {
        adv.on(eventName, (state: string) => {
          if (state === "opened") { this.hooks?.onAudioEnabledChange(false); this.hooks?.onPause(); }
          else if (state === "rewarded") rewarded = true;
          else if (state === "closed" || state === "failed") done();
        });
        if (kind === "interstitial") adv.showInterstitial("level_complete");
        else adv.showRewarded("shield");
        // never hang the game if the portal never answers
        setTimeout(done, 30000);
      } catch { done(); }
    });
  }
  async showInterstitialAd() { await this.adState("interstitial"); }
  async showRewardedAd(_rewardId: string) { return this.adState("rewarded"); }
}
