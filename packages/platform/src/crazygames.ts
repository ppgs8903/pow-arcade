import type { PlatformAdapter, PlatformHooks, PlatformInit } from "./types";

/** CrazyGames SDK v3 adapter.
 *  Docs: https://docs.crazygames.com/sdk/intro/
 *  The SDK script (https://sdk.crazygames.com/crazygames-sdk-v3.js) is
 *  injected before game code by the crazygames build mode (vite.config.ts).
 *  Honored here: init() awaited before any module use; loadingStart/Stop;
 *  gameplayStart/Stop bracketing (Full Launch requirement); portal mute
 *  setting synced; saves via the Data module (localStorage-shaped, cloud
 *  sync for signed-in players, 1MB cap) instead of plain localStorage;
 *  ads only via requestAd, audio muted + game paused in adStarted and
 *  restored in adFinished/adError. Outside CrazyGames/localhost the SDK is
 *  disabled and calls throw — everything is guarded with a localStorage
 *  fallback so local dev still works. */
declare const CrazyGames: any;

export class CrazyGamesPlatform implements PlatformAdapter {
  constructor(private saveKey: string) {}
  readonly id = "crazygames" as const;
  readonly capabilities = { ads: true, rewarded: true, cloudSave: true, leaderboard: false };
  private sdk: any = null;
  private hooks: PlatformHooks | null = null;
  private playing = false;

  private store() {
    return this.sdk?.data ?? {
      getItem: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
      setItem: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
    };
  }

  async init(hooks: PlatformHooks): Promise<PlatformInit> {
    this.hooks = hooks;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) hooks.onPause(); else hooks.onResume();
    });
    try {
      if (typeof CrazyGames !== "undefined" && CrazyGames?.SDK) {
        this.sdk = CrazyGames.SDK;
        await this.sdk.init();
        this.sdk.game.loadingStart();
        const applyMute = () => {
          try { hooks.onAudioEnabledChange(!this.sdk.game.settings.muteAudio); } catch { /* optional */ }
        };
        applyMute();
        try { this.sdk.game.addSettingsChangeListener(applyMute); } catch { /* optional */ }
      }
    } catch { this.sdk = null; }
    let save: string | null = null;
    try { save = this.store().getItem(this.saveKey); } catch { save = null; }
    return { save, language: navigator.language };
  }
  firstFrameReady() {}
  gameReady() { try { this.sdk?.game.loadingStop(); } catch { /* noop */ } }
  gameplayStart() {
    if (this.playing) return;
    this.playing = true;
    try { this.sdk?.game.gameplayStart(); } catch { /* noop */ }
  }
  gameplayStop() {
    if (!this.playing) return;
    this.playing = false;
    try { this.sdk?.game.gameplayStop(); } catch { /* noop */ }
  }
  async save(data: string) {
    try { this.store().setItem(this.saveKey, data); } catch { /* best effort */ }
  }
  async submitScore(_score: number) { /* no generic leaderboard module */ }
  async logEvent(_name: string, _params?: Record<string, number | boolean | string>) {}
  private requestAd(type: "midgame" | "rewarded"): Promise<boolean> {
    if (!this.sdk?.ad) return Promise.resolve(false);
    const wasPlaying = this.playing;
    this.gameplayStop();
    return new Promise((resolve) => {
      let settled = false;
      const done = (ok: boolean) => {
        if (settled) return;
        settled = true;
        try { this.hooks?.onAudioEnabledChange(!this.sdk.game.settings.muteAudio); } catch { this.hooks?.onAudioEnabledChange(true); }
        this.hooks?.onResume();
        if (wasPlaying) this.gameplayStart();
        resolve(ok);
      };
      try {
        this.sdk.ad.requestAd(type, {
          adStarted: () => { this.hooks?.onAudioEnabledChange(false); this.hooks?.onPause(); },
          adFinished: () => done(true),
          adError: () => done(false),
        });
      } catch { done(false); }
    });
  }
  async showInterstitialAd() { await this.requestAd("midgame"); }
  async showRewardedAd(_rewardId: string) { return this.requestAd("rewarded"); }
}
