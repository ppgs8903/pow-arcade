import type { PlatformAdapter } from "./types";

export type { PlatformAdapter, PlatformHooks, PlatformInit, PlatformId } from "./types";

/** Platform selection by build mode (.env.<platform> -> VITE_PLATFORM).
 *  Adapters are dynamically imported behind a statically-known branch,
 *  so Rollup drops the other platforms' code — and any platform-specific
 *  VITE_* keys they reference — from this platform's bundle. */
export interface PlatformOptions { saveKey: string }

export async function createPlatform(opts: PlatformOptions): Promise<PlatformAdapter> {
  const platform = import.meta.env.VITE_PLATFORM as string | undefined;
  if (platform === "youtube") {
    const { YouTubePlatform } = await import("./youtube");
    return new YouTubePlatform();
  }
  if (platform === "reddit") {
    const { RedditPlatform } = await import("./reddit");
    return new RedditPlatform(opts.saveKey);
  }
  if (platform === "crazygames") {
    const { CrazyGamesPlatform } = await import("./crazygames");
    return new CrazyGamesPlatform(opts.saveKey);
  }
  if (platform === "poki") {
    const { PokiPlatform } = await import("./poki");
    return new PokiPlatform(opts.saveKey);
  }
  if (platform === "playgama") {
    const { PlaygamaPlatform } = await import("./playgama");
    return new PlaygamaPlatform(opts.saveKey);
  }
  if (platform === "gamepix") {
    const { GamePixPlatform } = await import("./gamepix");
    return new GamePixPlatform(opts.saveKey);
  }
  if (platform === "gamemonetize") {
    const { GameMonetizePlatform } = await import("./gamemonetize");
    return new GameMonetizePlatform(opts.saveKey);
  }
  const { WebPlatform } = await import("./web");
  return new WebPlatform(opts.saveKey);
}
