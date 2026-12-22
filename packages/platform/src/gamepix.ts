import type { PlatformAdapter, PlatformHooks, PlatformInit } from "./types";

/** GamePix SDK v3 adapter.
 *  Docs: https://partners.gamepix.com/sdk/doc/javascript
 *  The build mode injects window.GamePixConfig = { lifecycle: 'manual' }
 *  and then the SDK script (https://integration.gamepix.com/sdk/v3/
 *  gamepix.sdk.js) before game code (see vite.config.ts).
 *  Honored here: required pause/resume handlers via GamePix.events.on
 *  (pause also mutes; the SDK calls them around ads automatically);
 *  manual lifecycle loading(100) -> loaded() -> gameStart();
 *  ads.interstitial()/ads.reward() promises resolving { success } —
 *  reward granted only on success:true; lang() for language; saves in
 *  plain localStorage, which the SDK synchronizes automatically. */
declare const GamePix: any;

export class GamePixPlatform implements PlatformAdapter {
  constructor(private saveKey: string) {}
  readonly id = "gamepix" as const;
  readonly capabilities = { ads: true, rewarded: true, cloudSave: true, leaderboard: false };
  private get sdk() { return typeof GamePix !== "undefined" ? GamePix : null; }
  private loadedSent = false;
  private gameStartSent = false;

  async init(hooks: PlatformHooks): Promise<PlatformInit> {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) hooks.onPause(); else hooks.onResume();
    });
    try {
      this.sdk?.events.on("pause", () => { hooks.onAudioEnabledChange(false); hooks.onPause(); });
      this.sdk?.events.on("resume", () => { hooks.onAudioEnabledChange(true); hooks.onResume(); });
      this.sdk?.lifecycle.loading(50);
    } catch { /* SDK absent locally */ }
    let save: string | null = null;
    try { save = localStorage.getItem(this.saveKey); } catch { /* private mode */ }
    let language: string | undefined;
    try { language = this.sdk?.lang() || navigator.language; } catch { language = navigator.language; }
    return { save, language };
  }
  firstFrameReady() {}
  gameReady() {
    if (this.loadedSent) return;
    this.loadedSent = true;
    try {
      this.sdk?.lifecycle.loading(100);
      void this.sdk?.lifecycle.loaded();
    } catch { /* noop */ }
  }
  gameplayStart() {
    if (this.gameStartSent) return; // gameStart signal is sent only once
    this.gameStartSent = true;
    try { this.sdk?.lifecycle.gameStart(); } catch { /* noop */ }
  }
  gameplayStop() { /* no stop signal in manual lifecycle */ }
  async save(data: string) {
    try { localStorage.setItem(this.saveKey, data); } catch { /* ignore */ }
  }
  async submitScore(score: number) {
    try {
      this.sdk?.updateScore?.(Math.max(0, Math.floor(score)));
      this.sdk?.happyMoment?.("level_complete");
    } catch { /* optional signals */ }
  }
  async logEvent(_name: string, _params?: Record<string, number | boolean | string>) {}
  async showInterstitialAd() {
    try { await this.sdk?.ads.interstitial(); } catch { /* no fill is fine */ }
  }
  async showRewardedAd(_rewardId: string) {
    try {
      const res = await this.sdk?.ads.reward();
      return res?.success === true;
    } catch { return false; }
  }
}
