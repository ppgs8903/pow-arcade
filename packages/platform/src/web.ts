import type { PlatformAdapter, PlatformHooks, PlatformInit } from "./types";

/** Plain web / local dev: localStorage save, no ads, no leaderboard. */
export class WebPlatform implements PlatformAdapter {
  constructor(private saveKey: string) {}
  readonly id = "web" as const;
  readonly capabilities = { ads: false, cloudSave: false, leaderboard: false };

  async init(_hooks: PlatformHooks): Promise<PlatformInit> {
    let save: string | null = null;
    try { save = localStorage.getItem(this.saveKey); } catch { /* private mode */ }
    return { save, language: navigator.language };
  }
  firstFrameReady() {}
  gameReady() {}
  async save(data: string) {
    try { localStorage.setItem(this.saveKey, data); } catch { /* ignore */ }
  }
  async submitScore(_score: number) {}
  async logEvent(_name: string, _params?: Record<string, number | boolean | string>) {}
  async showInterstitialAd() {}
  async showRewardedAd(_rewardId: string) { return false; }
}
