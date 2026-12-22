import { LEVELS } from "../game/levels";
import type { SaveData } from "../game/types";
import { useTranslation } from "react-i18next";

const LEVEL_NAME_KEYS = [
  "level.1.name", "level.2.name", "level.3.name",
  "level.4.name", "level.5.name", "level.6.name",
] as const;
const LEVEL_SUB_KEYS = [
  "level.1.sub", "level.2.sub", "level.3.sub",
  "level.4.sub", "level.5.sub", "level.6.sub",
] as const;

interface Props {
  save: SaveData;
  selected: number;
  onSelect: (i: number) => void;
}

export function LevelSelect({ save, selected, onSelect }: Props) {
  const { t } = useTranslation();
  return (
    <div className="level-select">
      <p className="level-label">
        {t("home.levelLabel", {
          level: selected + 1,
          name: t(LEVEL_NAME_KEYS[selected]),
          sub: t(LEVEL_SUB_KEYS[selected]),
        })}
      </p>
      <div className="level-dots">
        {LEVELS.map((_, i) => {
          const locked = i >= save.unlocked;
          const cls = locked ? "locked" : i === selected ? "selected" : "open";
          return (
            <button
              key={i}
              className={`level-dot ${cls}`}
              disabled={locked}
              onClick={() => onSelect(i)}
              aria-label={t("home.level", { level: i + 1 })}
            >
              {save.stars[i] && i !== selected ? "★" : i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
