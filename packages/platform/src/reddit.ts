import type { PlatformAdapter, PlatformHooks, PlatformInit } from "./types";

/** Reddit Devvit (Web model) adapter.
 *  The game runs as the expanded "game" entrypoint of a Devvit React
 *  template app; persistence (Redis) and the leaderboard live in the
 *  template's Hono server. Client <-> server is plain fetch to /api/*:
 *    GET  /api/init   -> { save: string | null, username?: string }
 *    POST /api/save   { data: string }
 *    POST /api/score  { score: number }
 *    POST /api/event  { name: string, params?: object }
 *  Server drop-in code: platforms/reddit/server-routes.ts
 *  Falls back to localStorage when /api is unreachable (local dev). */
export class RedditPlatform implements PlatformAdapter {
  constructor(private saveKey: string) {}
  readonly id = "reddit" as const;
  readonly capabilities = { ads: false, cloudSave: true, leaderboard: true };
  private serverAlive = false;

  private async api<T>(path: string, body?: unknown): Promise<T | null> {
    try {
      const base = import.meta.env.VITE_REDDIT_API_BASE || "/api";
      const res = await fetch(path.replace(/^\/api/, base), {
        method: body === undefined ? "GET" : "POST",
        headers: { "Content-Type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      if (!res.ok) return null;
      this.serverAlive = true;
      return (await res.json()) as T;
    } catch {
      return null;
    }
  }

  async init(hooks: PlatformHooks): Promise<PlatformInit> {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) hooks.onPause();
      else hooks.onResume();
    });
    const data = await this.api<{ save: string | null }>("/api/init");
    if (data) return { save: data.save };
    let local: string | null = null;
    try { local = localStorage.getItem(this.saveKey); } catch { /* ignore */ }
    return { save: local };
  }
  firstFrameReady() {}
  gameReady() {}
  async save(data: string) {
    if (this.serverAlive && (await this.api("/api/save", { data }))) return;
    try { localStorage.setItem(this.saveKey, data); } catch { /* ignore */ }
  }
  async submitScore(score: number) {
    if (this.serverAlive) await this.api("/api/score", { score: Math.floor(score) });
  }
  async logEvent(name: string, params?: Record<string, number | boolean | string>) {
    if (this.serverAlive) await this.api("/api/event", { name, params });
  }
  async showInterstitialAd() { /* Devvit has no ad SDK */ }
  async showRewardedAd(_rewardId: string) { return false; }
}
