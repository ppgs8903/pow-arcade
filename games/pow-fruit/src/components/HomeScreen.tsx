import type { Snapshot } from "../game/types";
import { LevelSelect } from "./LevelSelect";
import { useTranslation } from "react-i18next";

interface Props {
  snap: Snapshot;
  onStart: () => void;
  onEndless: () => void;
  onSelectLevel: (i: number) => void;
}

export function HomeScreen({ snap, onStart, onEndless, onSelectLevel }: Props) {
  const { t } = useTranslation();
  return (
    <div className="overlay home">
      <h1 className="title">
        <span>{t("home.titleLine1")}</span>
        <span>{t("home.titleLine2")}</span>
      </h1>
      <div className="title-badge">{t("home.badge")}</div>
      <div className="home-spacer" />
      <div className="home-actions">
        <button className="btn btn-primary btn-start" onClick={onStart}>{t("home.start")}</button>
        <button className="btn btn-purple btn-start" onClick={onEndless}>{t("home.endless")}</button>
      </div>
      <LevelSelect save={snap.save} selected={snap.selLevel} onSelect={onSelectLevel} />
      <p className="hint">
        {snap.save.endlessBest
          ? t("home.endlessBest", { seconds: snap.save.endlessBest })
          : t("home.hint")}
      </p>
    </div>
  );
}
