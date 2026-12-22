/** Platform abstraction: the game only talks to this interface.
 *  Implementations: Web (localStorage), YouTube Playables (ytgame SDK),
 *  Reddit Devvit (fetch /api/*), CrazyGames / Poki / Playgama / GamePix /
 *  GameMonetize (portal SDKs injected by their build modes). */
export type PlatformId =
  | "web" | "youtube" | "reddit"
  | "crazygames" | "poki" | "playgama" | "gamepix" | "gamemonetize";
export interface PlatformHooks {
  onPause: () => void;
  onResume: () => void;
  onAudioEnabledChange: (enabled: boolean) => void;
}
export interface PlatformInit {
  /** Serialized save string, or null for a new player. */
  save: string | null;
  /** BCP-47 language tag if the platform provides one. */
  language?: string;
}
export interface PlatformAdapter {
  readonly id: PlatformId;
  readonly capabilities: {
    ads: boolean;
    /** Rewarded ads specifically (some portals only do interstitials). */
    rewarded?: boolean;
    cloudSave: boolean;
    leaderboard: boolean;
  };
  init(hooks: PlatformHooks): Promise<PlatformInit>;
  /** First rendered frame is on screen (YouTube: must precede gameReady). */
  firstFrameReady(): void;
  /** Game is interactive (main menu); also the portal "loading finished"
   *  signal (CrazyGames loadingStop, Poki gameLoadingFinished,
   *  GamePix loaded, Playgama game_ready). */
  gameReady(): void;
  /** Optional gameplay bracketing for portals that require it
   *  (CrazyGames/Poki gameplayStart/Stop, GamePix gameStart).
   *  Called on level start/resume and level end/pause/quit. */
  gameplayStart?(): void;
  gameplayStop?(): void;
  save(data: string): Promise<void>;
  submitScore(score: number): Promise<void>;
  logEvent(name: string, params?: Record<string, number | boolean | string>): Promise<void>;
  showInterstitialAd(): Promise<void>;
  /** Resolves true only if the reward was earned. */
  showRewardedAd(rewardId: string): Promise<boolean>;
}
