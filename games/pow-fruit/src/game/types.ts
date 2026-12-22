export type Screen = "home" | "playing" | "paused" | "result";
export type TargetKind = "tap" | "mash" | "hold" | "swipe" | "drag" | "bomb" | "prop";
export type PropType = "slow" | "clear" | "double" | "shield";

export interface SaveData {
  unlocked: number;
  stars: Record<number, number>;
  best: Record<number, number>;
  muted: boolean;
  /** Best endless survival time in seconds. */
  endlessBest: number;
}
export interface LevelDef {
  bpm: number; dur: number; spawn: number; life: number;
  mix: Partial<Record<TargetKind, number>>; mashEvery?: number; theme: number;
}
export interface Target {
  kind: TargetKind; spot: number; x: number; y: number; born: number; life: number;
  done: boolean; fruit: string; taps: number; need: number; holdP: number; dir: number;
  wob: number; propType?: PropType; dest?: { x: number; y: number };
  home?: { x: number; y: number }; dragging?: boolean;
}
export interface ResultData {
  score: number; acc: number; stars: number; maxCombo: number; level: number;
  endless?: boolean; time?: number;
}
/** Snapshot pushed to React (throttled). Canvas owns the scene; React owns chrome UI. */
export interface Snapshot {
  screen: Screen; level: number; selLevel: number; score: number; combo: number;
  fever: number; feverMeter: number; progress: number;
  slow: number; double: number; shield: boolean;
  save: SaveData; result: ResultData | null; platform: string; adsSupported: boolean;
  mode: "level" | "endless"; elapsed: number; lang: "zh" | "en";
}
