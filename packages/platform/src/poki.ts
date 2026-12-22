import type { PlatformAdapter, PlatformHooks, PlatformInit } from "./types";

/** Poki SDK adapter.
 *  Docs: https://developers.poki.com/guide/sdk-html5
 *  The SDK script (https://game-cdn.poki.com/scripts/v2/poki-sdk.js) is
 *  injected before game code by the poki build mode (vite.config.ts).
 *  Honored here: init() awaited; gameLoadingFinished once interactive;
 *  gameplayStart/Stop bracketing every play segment; commercialBreak at
 *  natural breaks (Poki decides whether an ad actually shows);
 *  rewardedBreak resolves true only when the reward is earned; audio muted
 *  and game paused while an ad runs. Saves stay in localStorage (Poki has
 *  no save module). Poki is curated — see platforms/poki/README.md. */
declare const PokiSDK: any;

export class PokiPlatform implements PlatformAdapter {
  constructor(private saveKey: string) {}
  readonly id = "poki" as const;
  readonly capabilities = { ads: true, rewarded: true, cloudSave: false, leaderboard: false };
  private sdk: any = null;
  private hooks: PlatformHooks | null = null;
  private playing = false;

  async init(hooks: PlatformHooks): Promise<PlatformInit> {
    this.hooks = hooks;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) hooks.onPause(); else hooks.onResume();
    });
    try {
      if (typeof PokiSDK !== "undefined" && PokiSDK) {
        this.sdk = PokiSDK;
        await this.sdk.init();
      }
    } catch { /* SDK still usable for events in most failure modes */ }
    let save: string | null = null;
    try { save = localStorage.getItem(this.saveKey); } catch { /* private mode */ }
    return { save, language: navigator.language };
  }
  firstFrameReady() {}
  gameReady() { try { this.sdk?.gameLoadingFinished(); } catch { /* noop */ } }
  gameplayStart() {
    if (this.playing) return;
    this.playing = true;
    try { this.sdk?.gameplayStart(); } catch { /* noop */ }
  }
  gameplayStop() {
    if (!this.playing) return;
    this.playing = false;
    try { this.sdk?.gameplayStop(); } catch { /* noop */ }
  }
  async save(data: string) {
    try { localStorage.setItem(this.saveKey, data); } catch { /* ignore */ }
  }
  async submitScore(_score: number) {}
  async logEvent(_name: string, _params?: Record<string, number | boolean | string>) {}
  private adBreak(kind: "commercialBreak" | "rewardedBreak"): Promise<boolean> {
    if (!this.sdk?.[kind]) return Promise.resolve(false);
    const wasPlaying = this.playing;
    this.gameplayStop();
    // callback fires only if an ad will actually show: mute + pause then
    const onAdStart = () => { this.hooks?.onAudioEnabledChange(false); this.hooks?.onPause(); };
    return Promise.resolve()
      .then(() => this.sdk[kind](onAdStart))
      .then((withReward: unknown) => kind === "rewardedBreak" ? withReward === true : true)
      .catch(() => false)
      .then((ok) => {
        this.hooks?.onAudioEnabledChange(true);
        this.hooks?.onResume();
        if (wasPlaying) this.gameplayStart();
        return ok;
      });
  }
  async showInterstitialAd() { await this.adBreak("commercialBreak"); }
  async showRewardedAd(_rewardId: string) { return this.adBreak("rewardedBreak"); }
}
