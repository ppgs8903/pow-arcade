import { useState } from "react";
import { faqItems } from "../site";

const moves = [
  {
    title: "Tap & Mash",
    body: "Quick tap standard fruit; rapid-mash golden fruit before rings turn red.",
    tone: "bg-surface-low text-on-surface-variant",
    label: "text-primary",
  },
  {
    title: "Hold, Swipe & Drag",
    body: "Charge holds, slice directional arrows, and drag fruit into the star ring.",
    tone: "bg-surface-low text-on-surface-variant",
    label: "text-secondary",
  },
  {
    title: "FEVER ×2 & Power-Ups",
    body: "Chain hits to fill FEVER and unlock Slow-Mo, Screen Clear, 2× Points, and Shield.",
    tone: "bg-fever-gold text-ink",
    label: "text-ink",
  },
  {
    title: "Bomb Traps",
    body: "Leave bombs alone — they expire safely for points; tapping breaks your combo.",
    tone: "bg-error-container text-on-error-container",
    label: "text-on-error-container",
  },
];

const levels = [
  { n: "1", name: "Circle Pop", desc: "Pure tap circles" },
  { n: "2", name: "Mash Madness", desc: "Golden multi-taps" },
  { n: "3", name: "Hold & Drag", desc: "Charge & star drag" },
  { n: "4", name: "Swipe Slice", desc: "Directional swipes" },
  { n: "5", name: "Bomb Party", desc: "Full mix with bombs" },
  { n: "6", name: "Dopamine Finale", desc: "148 BPM + ∞ Endless" },
];

export function GuideSection() {
  const [tab, setTab] = useState<"moves" | "levels">("moves");
  const tabOn = "min-h-11 rounded-full bg-primary px-gutter-md py-gutter-xs font-label text-label-sm text-on-primary";
  const tabOff = "min-h-11 rounded-full px-gutter-md py-gutter-xs font-label text-label-sm text-on-surface";

  return (
    <section
      id="guide"
      className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-gutter-lg px-gutter-md lg:grid-cols-12 lg:px-gutter-lg"
    >
      {/* Left: tabbed how-to-play */}
      <div className="comic-shadow flex flex-col gap-gutter-md rounded-xl border-2 border-ink bg-surface-lowest p-gutter-lg lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-lg text-on-surface">How POW! FRUIT Works</h2>
          <div className="inline-flex gap-gutter-xs rounded-full border-2 border-ink bg-surface-container p-gutter-xs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "moves"}
              onClick={() => setTab("moves")}
              className={tab === "moves" ? tabOn : tabOff}
            >
              Moves
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "levels"}
              onClick={() => setTab("levels")}
              className={tab === "levels" ? tabOn : tabOff}
            >
              6 Levels
            </button>
          </div>
        </div>

        {tab === "moves" ? (
          <div id="tab-moves" role="tabpanel" className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
            {moves.map((m) => (
              <div key={m.title} className={`rounded-lg border-2 border-ink p-gutter-md ${m.tone}`}>
                <p className={`font-label text-label-md ${m.label}`}>{m.title}</p>
                <p className="font-body text-body-md">{m.body}</p>
              </div>
            ))}
          </div>
        ) : (
          <div id="tab-levels" role="tabpanel" className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
            {levels.map((l) => (
              <div
                key={l.n}
                className={`rounded-lg border-2 border-ink p-gutter-sm ${
                  l.n === "6"
                    ? "bg-secondary-container text-on-secondary-container"
                    : "bg-surface-low text-on-surface"
                }`}
              >
                <span className="font-label text-label-md text-primary">
                  {l.n} · {l.name}
                </span>{" "}
                — {l.desc}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right: FAQ accordion */}
      <div className="comic-shadow flex flex-col gap-gutter-sm rounded-xl border-2 border-ink bg-surface-lowest p-gutter-lg lg:col-span-5">
        <h2 className="mb-gutter-xs font-headline text-headline-lg text-on-surface">FAQ</h2>
        {faqItems.slice(0, 3).map((f, i) => (
          <details
            key={f.q}
            open={i === 0}
            className="rounded-lg border-2 border-ink bg-surface-low p-gutter-md"
          >
            <summary className="cursor-pointer font-title text-title-md text-on-surface">
              {f.q}
            </summary>
            <p className="pt-gutter-xs font-body text-body-md text-on-surface-variant">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
