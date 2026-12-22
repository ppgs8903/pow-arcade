import { useTranslation } from "react-i18next";
import type { Lang } from "../i18n";

interface Props {
  open: boolean;
  lang: Lang;
  muted: boolean;
  onClose: () => void;
  onToggleOpen: () => void;
  onSetLang: (lang: Lang) => void;
  onToggleMute: () => void;
}

/** Top-right gear button opens this drawer: language + sound. */
export function SettingsDrawer({ open, lang, muted, onClose, onToggleOpen, onSetLang, onToggleMute }: Props) {
  const { t } = useTranslation();
  return (
    <>
      <button
        className="settings-btn"
        aria-label={t("settings.title")}
        onClick={onToggleOpen}
      >
        ⚙
      </button>
      {open && (
        <div className="drawer-backdrop" onClick={onClose}>
          <div className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <span>{t("settings.title")}</span>
              <button className="drawer-close" aria-label={t("settings.close")} onClick={onClose}>✕</button>
            </div>
            <div className="drawer-row">
              <span>{t("settings.language")}</span>
              <div className="seg">
                <button className={lang === "en" ? "seg-on" : ""} onClick={() => onSetLang("en")}>
                  {t("settings.english")}
                </button>
                <button className={lang === "zh" ? "seg-on" : ""} onClick={() => onSetLang("zh")}>
                  {t("settings.chinese")}
                </button>
              </div>
            </div>
            <div className="drawer-row">
              <span>{t("settings.sound")}</span>
              <div className="seg">
                <button className={!muted ? "seg-on" : ""} onClick={() => muted && onToggleMute()}>
                  {t("settings.on")}
                </button>
                <button className={muted ? "seg-on" : ""} onClick={() => !muted && onToggleMute()}>
                  {t("settings.off")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
