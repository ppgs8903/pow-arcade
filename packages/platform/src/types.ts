/** Platform abstraction: the game only talks to this interface.
 *  Implementations: Web (localStorage), YouTube Playables (ytgame SDK),
 *  Reddit Devvit (postMessage bridge to the Devvit host app). */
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
  readonly id: "web" | "youtube" | "reddit";
  readonly capabilities: { ads: boolean; cloudSave: boolean; leaderboard: boolean };
  init(hooks: PlatformHooks): Promise<PlatformInit>;
  /** First rendered frame is on screen (YouTube: must precede gameReady). */
  firstFrameReady(): void;
  /** Game is interactive (main menu). */
  gameReady(): void;
  save(data: string): Promise<void>;
  submitScore(score: number): Promise<void>;
  logEvent(name: string, params?: Record<string, number | boolean | string>): Promise<void>;
  showInterstitialAd(): Promise<void>;
  /** Resolves true only if the reward was earned. */
  showRewardedAd(rewardId: string): Promise<boolean>;
}
