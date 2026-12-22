import { useEffect, useRef, useState } from "react";
import { gamePageHref, href } from "../site";
import { IconExternal, IconFullscreen, IconLightbulb, IconRefresh } from "./Icons";

export function PlayStage() {
  const [aspect, setAspect] = useState<"mobile" | "wide">("mobile");
  const [theater, setTheater] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [lastPlayed, setLastPlayed] = useState("POW! FRUIT");
  const shellRef = useRef<HTMLDivElement>(null);
  // Defer the game iframe (full game bundle) until the stage nears the
  // viewport; a real-gameplay poster holds the layout meanwhile (no CLS).
  const [loadGame, setLoadGame] = useState(false);
  useEffect(() => {
    const el = shellRef.current;
    if (!el || loadGame) return;
    if (!("IntersectionObserver" in window)) { setLoadGame(true); return; }
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) setLoadGame(true); },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [loadGame]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("pow_arcade_last_game");
      if (saved) setLastPlayed(saved);
    } catch {
      /* storage blocked — keep default */
    }
  }, []);

  useEffect(() => {
    if (!theater) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTheater(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [theater]);

  const shellClass =
    aspect === "mobile"
      ? "relative mx-auto aspect-[9/16] max-h-[680px] w-full max-w-sm overflow-hidden rounded-xl border-2 border-ink bg-surface-lowest comic-shadow"
      : "relative mx-auto aspect-[16/9] max-h-[680px] w-full max-w-4xl overflow-hidden rounded-xl border-2 border-ink bg-surface-lowest comic-shadow";

  const tabOn =
    "min-h-11 rounded-full bg-primary px-gutter-sm py-gutter-xs font-label text-label-sm text-on-primary";
  const tabOff =
    "min-h-11 rounded-full px-gutter-sm py-gutter-xs font-label text-label-sm text-on-surface";

  return (
    <section
      id="play-stage"
      className="relative z-50 mx-auto w-full max-w-7xl px-gutter-md lg:px-gutter-lg"
    >
      {/* Theater lights-out backdrop */}
      {theater && (
        <div
          aria-hidden="true"
          onClick={() => setTheater(false)}
          className="fixed inset-0 z-40 bg-inverse-surface opacity-90"
        />
      )}

      <div
        id="stage-cabinet"
        className="comic-shadow-lg relative z-50 flex flex-col overflow-hidden rounded-xl border-2 border-ink bg-surface-lowest"
      >
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b-2 border-ink bg-inverse-surface px-gutter-md py-gutter-sm text-inverse-on-surface lg:px-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-block h-2.5 w-2.5 rounded-full border border-surface bg-success" />
            <h2
              id="stage-game-title"
              className="font-headline text-headline-md text-fever-gold"
            >
              POW! FRUIT
            </h2>
            <span className="hidden items-center rounded-full border border-ink bg-surface-lowest px-gutter-sm py-gutter-xs font-label text-label-sm text-ink sm:inline-flex">
              Live Browser Iframe
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-xs lg:gap-gutter-sm">
            <div
              role="group"
              aria-label="Game viewport aspect"
              className="inline-flex items-center gap-gutter-xs rounded-full border-2 border-ink bg-surface-high p-gutter-xs"
            >
              <button type="button" aria-pressed={aspect === "mobile"} onClick={() => setAspect("mobile")} className={aspect === "mobile" ? tabOn : tabOff}>
                9:16 Phone
              </button>
              <button type="button" aria-pressed={aspect === "wide"} onClick={() => setAspect("wide")} className={aspect === "wide" ? tabOn : tabOff}>
                16:9 Wide
              </button>
            </div>

            <button
              type="button"
              aria-pressed={theater}
              onClick={() => setTheater((v) => !v)}
              className="inline-flex min-h-11 items-center gap-gutter-xs rounded-full border-2 border-ink bg-surface-lowest px-gutter-md py-gutter-xs font-label text-label-sm text-on-surface hover:bg-surface-low"
            >
              <IconLightbulb className="text-label-md" />
              <span className="hidden sm:inline">Theater</span>
            </button>

            <button
              type="button"
              aria-label="Reload game"
              onClick={() => setReloadKey((k) => k + 1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-surface-lowest text-on-surface hover:bg-surface-low"
            >
              <IconRefresh className="text-title-md" />
            </button>

            <button
              type="button"
              aria-label="Fullscreen game"
              onClick={() => shellRef.current?.requestFullscreen?.()}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-surface-lowest text-on-surface hover:bg-surface-low"
            >
              <IconFullscreen className="text-title-md" />
            </button>

            <a
              id="external-game-link"
              href={gamePageHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open game in new tab"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-fever-gold text-ink hover:brightness-105"
            >
              <IconExternal className="text-title-md" />
            </a>
          </div>
        </div>

        {/* Iframe viewport */}
        <div className="halftone-cyan flex justify-center bg-surface-low p-gutter-md lg:p-gutter-lg">
          <div ref={shellRef} id="iframe-shell" className={shellClass}>
            {loadGame ? (
              <iframe
                key={reloadKey}
                id="game-iframe"
                src={gamePageHref}
                title="POW! FRUIT playable browser game"
                className="h-full w-full border-0"
                allow="autoplay; fullscreen"
                loading="lazy"
              />
            ) : (
              <button
                type="button"
                onClick={() => setLoadGame(true)}
                aria-label="Load POW! FRUIT game"
                className="relative block h-full w-full"
              >
                <img
                  src={href("screenshot-gameplay.webp")}
                  width={720}
                  height={540}
                  alt=""
                  className="h-full w-full object-cover object-center"
                />
                <span className="absolute inset-x-0 bottom-0 bg-inverse-surface/85 py-gutter-sm font-label text-label-md text-fever-gold">
                  Tap to load POW! FRUIT
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Status footer */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-t-2 border-ink bg-surface-lowest px-gutter-md py-gutter-sm lg:px-gutter-lg">
          <p className="font-label text-label-sm text-on-surface-variant">
            Tip: Switch between 9:16 Phone and 16:9 Wide, or toggle Theater mode to dim the page.
          </p>
          <span id="recent-played-pill" className="font-mono text-mono-md text-primary">
            Last played: {lastPlayed}
          </span>
        </div>
      </div>
    </section>
  );
}
