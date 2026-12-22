import type { SaveData } from "./types";
import { clamp } from "./constants";

export const SAVE_KEY = "powFruitSaveV2";
export const defaultSave = (): SaveData => ({ unlocked: 1, stars: {}, best: {}, muted: false, endlessBest: 0 });

export function parseSave(raw: string | null | undefined): SaveData {
  const save = defaultSave();
  if (!raw) return save;
  try {
    const p = JSON.parse(raw);
    if (p && typeof p === "object") {
      save.unlocked = clamp(parseInt(p.unlocked) || 1, 1, 6);
      save.stars = p.stars && typeof p.stars === "object" ? p.stars : {};
      save.best = p.best && typeof p.best === "object" ? p.best : {};
      save.muted = !!p.muted;
      save.endlessBest = p.endlessBest || 0;
    }
  } catch { /* corrupted save -> defaults */ }
  return save;
}
export const serializeSave = (save: SaveData) => JSON.stringify(save);
