import type { PlatformAdapter, PlatformHooks, PlatformInit } from "./types";

/** GameMonetize SDK adapter.
 *  Docs: https://gamemonetize.com/sdk
 *  Official snippet: define window.SDK_OPTIONS = { gameId, onEvent }
 *  BEFORE loading https://api.gamemonetize.com/sdk.js; the SDK then
 *  exposes window.sdk.showBanner() for interstitials and fires
 *  SDK_GAME_PAUSE (pause + mute, mandatory) / SDK_GAME_START (resume).
 *  We set SDK_OPTIONS and load the script from the adapter so the gameId
 *  comes from .env.gamemonetize (VITE_GAMEMONETIZE_GAME_ID — the user
 *  fills in the 32-char id from their GameMonetize dashboard; it is a
 *  public identifier, not a secret). No rewarded format exists, so
 *  capabilities.rewarded is false and the shield button stays hidden.
 *  Saves stay in localStorage. */
declare const sdk: any;

export class GameMonetizePlatform implements PlatformAdapter {
  constructor(private saveKey: string) {}
  readonly id = "gamemonetize" as const;
  readonly capabilities = { ads: true, rewarded: false, cloudSave: false, leaderboard: false };
  private hooks: PlatformHooks | null = null;
  private adWaiters: Array<() => void> = [];

  async init(hooks: PlatformHooks): Promise<PlatformInit> {
    this.hooks = hooks;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) hooks.onPause(); else hooks.onResume();
    });
    try {
      (window as any).SDK_OPTIONS = {
        gameId: import.meta.env.VITE_GAMEMONETIZE_GAME_ID || "",
        onEvent: (a: { name: string }) => {
          if (a.name === "SDK_GAME_PAUSE") {
            hooks.onAudioEnabledChange(false);
            hooks.onPause();
          } else if (a.name === "SDK_GAME_START") {
            hooks.onAudioEnabledChange(true);
            hooks.onResume();
            this.adWaiters.splice(0).forEach((fn) => fn());
          }
        },
      };
      const s = document.createElement("script");
      s.src = "https://api.gamemonetize.com/sdk.js";
      s.async = true;
      document.head.appendChild(s);
    } catch { /* offline/local: game still runs, just no ads */ }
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
  async showInterstitialAd() {
    const gm = typeof sdk !== "undefined" ? sdk : (window as any).sdk;
    if (!gm?.showBanner) return;
    await new Promise<void>((resolve) => {
      let settled = false;
      const done = () => { if (!settled) { settled = true; resolve(); } };
      this.adWaiters.push(done);
      try { gm.showBanner(); } catch { done(); return; }
      // no-fill / not in network: SDK_GAME_START may never fire
      setTimeout(done, 4000);
    });
  }
  async showRewardedAd(_rewardId: string) { return false; }
}
