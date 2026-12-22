import type { Snapshot } from "../game/types";
import { useTranslation } from "react-i18next";

interface Props {
  snap: Snapshot;
  onBack: () => void;
}

export function Hud({ snap, onBack }: Props) {
  const { t } = useTranslation();
  const feverPct = snap.fever > 0 ? (snap.fever / 6) * 100 : snap.feverMeter;
  const chips: [string, string][] = [];
  if (snap.slow > 0) chips.push([`${t("hud.slow")} ${Math.ceil(snap.slow)}s`, "chip-cyan"]);
  if (snap.double > 0) chips.push([`${t("hud.double")} ${Math.ceil(snap.double)}s`, "chip-orange"]);
  if (snap.shield) chips.push([t("hud.shield"), "chip-purple"]);
  return (
    <div className="hud">
      <div className="hud-row">
        <button className="back-btn" onClick={onBack} aria-label={t("home.back")}>‹</button>
        <div className={`score-box ${snap.mode === "endless" && snap.score < 900 ? "low" : ""}`}>
          {String(Math.max(0, Math.floor(snap.score))).padStart(6, "0")}
        </div>
        <div className={`combo-box ${snap.combo >= 10 ? "hot" : ""}`}>×{snap.combo}</div>
      </div>
      <div className="fever-bar">
        <div
          className={`fever-fill ${snap.fever > 0 ? "active" : ""}`}
          style={{ width: `${feverPct}%` }}
        />
        <span className="fever-label">{snap.fever > 0 ? "FEVER!" : "FEVER"}</span>
        {snap.mode === "endless" && (
          <span className="endless-time">∞ {Math.floor(snap.elapsed)}s</span>
        )}
      </div>
      <div className="progress-bar">
        <div
          className={`progress-fill ${snap.mode === "endless" ? (snap.score < 900 ? "danger" : "gauge") : ""}`}
          style={{ width: `${snap.progress * 100}%` }}
        />
      </div>
      {chips.length > 0 && (
        <div className="chips">
          {chips.map(([label, cls]) => (
            <span key={label} className={`chip ${cls}`}>{label}</span>
          ))}
        </div>
      )}
    </div>
  );
}
