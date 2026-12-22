import type { PlatformAdapter, PlatformHooks, PlatformInit } from "./types";

/** YouTube Playables adapter.
 *  SDK: https://developers.google.com/youtube/gaming/playables/reference/sdk
 *  The SDK script (https://www.youtube.com/game_api/v1) is injected before
 *  game code by the youtube build mode (see vite.config.ts).
 *  Rules honored here: firstFrameReady before gameReady; progress saved
 *  ONLY via ytgame.game.saveData; loadData awaited before first save;
 *  pause/resume/audio callbacks wired to the engine. */
declare const ytgame: any;

export const inPlayablesEnv = () =>
  typeof ytgame !== "undefined" && !!ytgame?.IN_PLAYABLES_ENV;

export class YouTubePlatform implements PlatformAdapter {
  readonly id = "youtube" as const;
  readonly capabilities = { ads: true, rewarded: true, cloudSave: true, leaderboard: true };
  private loaded = false;

  async init(hooks: PlatformHooks): Promise<PlatformInit> {
    ytgame.system.onPause(hooks.onPause);
    ytgame.system.onResume(hooks.onResume);
    ytgame.system.onAudioEnabledChange(hooks.onAudioEnabledChange);
    hooks.onAudioEnabledChange(ytgame.system.isAudioEnabled());
    let language: string | undefined;
    let save: string | null = null;
    try { language = await ytgame.system.getLanguage(); } catch { /* optional */ }
    try {
      const data = await ytgame.game.loadData();
      save = typeof data === "string" && data !== "" ? data : null;
    } catch { save = null; }
    this.loaded = true;
    return { save, language };
  }
  firstFrameReady() { try { ytgame.game.firstFrameReady(); } catch { /* noop */ } }
  gameReady() { try { ytgame.game.gameReady(); } catch { /* noop */ } }
  async save(data: string) {
    if (!this.loaded) return; // saves before loadData completes are rejected
    try { await ytgame.game.saveData(data); } catch { /* best effort */ }
  }
  async submitScore(score: number) {
    try { await ytgame.engagement.sendScore({ value: Math.floor(score) }); } catch { /* ignore */ }
  }
  async logEvent(name: string, params?: Record<string, number | boolean | string>) {
    try { await ytgame.events?.logCoreEvent(name, params); } catch { /* preview API */ }
  }
  async showInterstitialAd() {
    try { await ytgame.ads.requestInterstitialAd(); } catch { /* no guarantee */ }
  }
  async showRewardedAd(rewardId: string) {
    const id = import.meta.env.VITE_YT_REWARD_SHIELD_ID || rewardId;
    try { return !!(await ytgame.ads.requestRewardedAd(id)); }
    catch { return false; }
  }
}
