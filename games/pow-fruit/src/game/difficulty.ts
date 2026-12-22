/** Difficulty model — nothing is hard-coded per second; everything derives
 *  from one difficulty value d ∈ [0,1] computed from elapsed time and
 *  recent player performance, then mapped to spawn/mix/lifetime parameters.
 *
 *  Time curve (endless): logistic, gentle start, steepest around 50s,
 *  saturating near 1 after ~120s so it never becomes impossible-by-formula.
 *    d_time = 1 / (1 + exp(-(t - 50) / 28))
 *  Levels: d_time follows level progress through the same logistic shape.
 *
 *  Performance adjustment: accuracy above 85% pushes d up, below 60%
 *  eases it down (rubber-banding), bounded to ±0.15 so time stays dominant.
 */

export interface DifficultyParams {
  d: number;
  spawnInterval: number; // seconds between spawns (before jitter)
  doubleSpawnChance: number;
  lifeScale: number; // multiplier on target lifetime
  mix: Record<string, number>; // kind weights for endless
  mashInterval: number; // seconds between mash targets
  mashNeed: (rnd: () => number) => number;
  holdNeed: (rnd: () => number) => number; // seconds of holding, varies per target
  drainPerSec: number; // endless score drain
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function difficultyAt(
  elapsed: number,
  mode: "level" | "endless",
  levelProgress: number, // 0..1 for levels
  accuracy: number, // 0..1 recent hit rate, 0.75 = neutral
): DifficultyParams {
  const t = mode === "endless" ? elapsed : levelProgress * 100;
  const dTime = 1 / (1 + Math.exp(-(t - 50) / 28));
  const dPerf = clamp((accuracy - 0.75) * 0.6, -0.15, 0.15);
  const d = clamp(dTime + dPerf, 0, 1);

  return {
    d,
    spawnInterval: lerp(1.05, 0.52, d),
    doubleSpawnChance: lerp(0, 0.4, Math.max(0, d - 0.35) / 0.65),
    lifeScale: lerp(1.18, 0.72, d),
    mix: {
      tap: lerp(0.72, 0.44, d),
      hold: lerp(0.03, 0.11, d),
      swipe: lerp(0.1, 0.17, d),
      drag: lerp(0.08, 0.13, d),
      bomb: lerp(0.04, 0.13, d),
    },
    mashInterval: lerp(15, 9, d),
    // early: always 2 taps; later sometimes 3
    mashNeed: (rnd) => 2 + (rnd() < d * 0.55 ? 1 : 0),
    // every hold target gets its own charge time: short early, longer later,
    // always with per-target variance so holds never feel identical
    holdNeed: (rnd) => lerp(0.32, 0.72, d) * (0.8 + rnd() * 0.5),
    drainPerSec: 70 + 260 * d * d + Math.max(0, elapsed - 100) * 2.2,
  };
}
