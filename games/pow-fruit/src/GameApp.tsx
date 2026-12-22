import { useCallback, useEffect, useRef, useState } from "react";
import { GameCanvas } from "./components/GameCanvas";
import { HomeScreen } from "./components/HomeScreen";
import { Hud } from "./components/Hud";
import { PauseOverlay } from "./components/PauseOverlay";
import { ResultScreen } from "./components/ResultScreen";
import { SettingsDrawer } from "./components/SettingsDrawer";
import type { GameEngine } from "./game/engine";
import { defaultSave } from "./game/storage";
import type { Snapshot } from "./game/types";
import { getLang, setLang, type Lang } from "./i18n";

const initialSnapshot: Snapshot = {
  screen: "home", level: 0, selLevel: 0, score: 0, combo: 0,
  fever: 0, feverMeter: 0, progress: 0, slow: 0, double: 0, shield: false,
  save: defaultSave(), result: null, platform: "web", adsSupported: false,
  mode: "level", elapsed: 0, lang: getLang(),
};

export default function App() {
  const [snap, setSnap] = useState<Snapshot>(initialSnapshot);
  const [lang, setLangState] = useState<Lang>(getLang());
  // Platform may report its language after init (YouTube getLanguage).
  useEffect(() => { if (snap.lang !== lang) setLangState(snap.lang); }, [snap.lang, lang]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const chooseLang = (next: Lang) => {
    setLang(next);
    setLangState(next);
    setSettingsOpen(false); // close drawer so it never covers the start buttons
  };
  const engineRef = useRef<GameEngine | null>(null);
  const engine = () => engineRef.current;

  const start = useCallback(() => engine()?.startLevel(snap.selLevel), [snap.selLevel]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // P toggles pause (Esc is reserved by browsers for exiting fullscreen —
      // Playgama rule 1.5.2 forbids using it)
      if (e.code === "KeyP") {
        if (snap.screen === "playing") engine()?.pause();
        else if (snap.screen === "paused") engine()?.resume();
      }
      if ((e.code === "Space" || e.code === "Enter") && !e.repeat) {
        e.preventDefault();
        if (snap.screen === "home") start();
        else if (snap.screen === "result" && snap.result && snap.result.level < 5)
          engine()?.startLevel(snap.result.level + 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [snap.screen, snap.result, start]);

  return (
    <div className={`stage lang-${lang}`}>
      <div className="phone">
        <GameCanvas onSnapshot={setSnap} engineRef={engineRef} />
        {snap.screen === "home" && (
          <HomeScreen
            snap={snap}
            onStart={start}
            onEndless={() => engine()?.startEndless()}
            onSelectLevel={(i) => engine()?.selectLevel(i)}
          />
        )}
        {(snap.screen === "playing" || snap.screen === "paused") && (
          <Hud snap={snap} onBack={() => engine()?.goHome()} />
        )}
        {snap.screen === "paused" && (
          <PauseOverlay
            onResume={() => engine()?.resume()}
            onQuit={() => engine()?.goHome()}
          />
        )}
        {snap.screen === "result" && snap.result && (
          <ResultScreen
            snap={snap}
            onNext={() => engine()?.startLevel(snap.result!.level + 1)}
            onRetry={() =>
              snap.result!.endless
                ? engine()?.startEndless()
                : engine()?.startLevel(snap.result!.level)
            }
            onHome={() => engine()?.goHome()}
            onRewardedShield={() => void engine()?.rewardedShield()}
          />
        )}
        <SettingsDrawer
          open={settingsOpen}
          lang={lang}
          muted={snap.save.muted}
          onClose={() => setSettingsOpen(false)}
          onToggleOpen={() => setSettingsOpen((v) => !v)}
          onSetLang={chooseLang}
          onToggleMute={() => engine()?.toggleMute()}
        />
      </div>
    </div>
  );
}
