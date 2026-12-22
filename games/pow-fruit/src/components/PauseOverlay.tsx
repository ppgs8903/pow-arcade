import { useTranslation } from "react-i18next";

interface Props {
  onResume: () => void;
  onQuit: () => void;
}

export function PauseOverlay({ onResume, onQuit }: Props) {
  const { t } = useTranslation();
  return (
    <div className="overlay pause">
      <h2 className="pause-title">{t("pause.title")}</h2>
      <button className="btn btn-primary" onClick={onResume}>{t("pause.resume")}</button>
      <button className="btn btn-white" onClick={onQuit}>{t("pause.home")}</button>
    </div>
  );
}
