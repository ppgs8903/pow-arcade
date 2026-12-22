import type { Snapshot } from "../game/types";
import { useTranslation } from "react-i18next";

const LEVEL_NAME_KEYS = [
  "level.1.name", "level.2.name", "level.3.name",
  "level.4.name", "level.5.name", "level.6.name",
] as const;

interface Props {
  snap: Snapshot;
  onNext: () => void;
  onRetry: () => void;
  onHome: () => void;
  onRewardedShield: () => void;
}

export function ResultScreen({ snap, onNext, onRetry, onHome, onRewardedShield }: Props) {
  const { t } = useTranslation();
  const r = snap.result!;
  return (
    <div className="overlay result">
      <h2 className="result-title">{r.endless ? t("result.timeUp") : t("result.clear")}</h2>
      <p className="result-level">
        {r.endless ? t("result.endlessLine", { seconds: r.time }) : `${t("home.level", { level: r.level + 1 })} · ${t(LEVEL_NAME_KEYS[r.level])}`}
      </p>
      {r.endless ? (
        <div className="endless-mark">∞</div>
      ) : (
        <div className="stars">
          {[0, 1, 2].map((i) => (
            <span key={i} className={`star ${i === 1 ? "big" : ""} ${i < r.stars ? "on" : ""}`}>★</span>
          ))}
        </div>
      )}
      <div className="result-spacer" />
      <div className="result-card">
        <div className="result-score">
          {r.endless ? t("result.seconds", { seconds: r.time }) : r.score.toLocaleString()}
        </div>
        <div className="result-meta">
          {r.endless
            ? t("result.endlessMeta", { score: r.score.toLocaleString(), best: snap.save.endlessBest })
            : t("result.meta", { accuracy: Math.round(r.acc * 100), combo: r.maxCombo })}
        </div>
      </div>
      {r.endless ? (
        <button className="btn btn-purple btn-wide" onClick={onRetry}>{t("result.retryEndless")}</button>
      ) : r.level < 5 ? (
        <button className="btn btn-primary btn-wide" onClick={onNext}>{t("result.next")}</button>
      ) : (
        <button className="btn btn-yellow btn-wide" onClick={onHome}>{t("result.allClear")}</button>
      )}
      <div className="btn-row">
        <button className="btn btn-yellow" onClick={onRetry}>{t("result.retry")}</button>
        <button className="btn btn-white" onClick={onHome}>{t("pause.home")}</button>
      </div>
      {snap.adsSupported && (
        <button className="btn btn-ghost" onClick={onRewardedShield}>
          {t("result.adShield")}
        </button>
      )}
    </div>
  );
}
