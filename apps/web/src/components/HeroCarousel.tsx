import { useEffect, useRef, useState } from "react";
import { gamePageHref, href } from "../site";
import { IconBubbles, IconCake, IconChevronLeft, IconChevronRight, IconExternal, IconPlay } from "./Icons";

const SLIDE_COUNT = 3;

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const regionRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    // Respect reduced-motion: no auto-advance for those users.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!paused.current && !document.hidden)
        setActive((i) => (i + 1) % SLIDE_COUNT);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const show = (idx: number) => setActive(((idx % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT);

  return (
    <section
      id="hero-carousel"
      className="mx-auto w-full max-w-7xl px-gutter-md pt-gutter-lg lg:px-gutter-lg lg:pt-gutter-xl"
    >
      <div
        ref={regionRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured Arcade Games"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onFocus={() => (paused.current = true)}
        onBlur={() => (paused.current = false)}
        className="comic-shadow-lg relative overflow-hidden rounded-xl border-2 border-ink bg-surface-lowest"
      >
        <div>
          {/* Slide 1: POW! FRUIT (live) */}
          <article
            data-slide="0"
            hidden={active !== 0}
            className="halftone-pink grid grid-cols-1 items-center gap-gutter-lg p-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl lg:p-gutter-xl"
          >
            <div className="flex flex-col gap-gutter-md lg:col-span-7">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="inline-flex items-center gap-gutter-xs rounded-full border-2 border-ink bg-primary-container px-gutter-md py-gutter-xs text-on-primary-container">
                  <span className="inline-block h-2 w-2 rounded-full border border-ink bg-punch-pink" />
                  <span className="font-label text-label-sm">PLAYABLE NOW · FEATURED #1</span>
                </span>
                <span className="inline-flex items-center rounded-full border-2 border-ink bg-fever-gold px-gutter-md py-gutter-xs font-mono text-mono-md text-ink tabular-nums">
                  6 LEVELS + ∞
                </span>
              </div>

              <h1 className="text-balance font-display text-display-lg-mobile text-on-surface lg:text-display-lg">
                POW! FRUIT — punch the fruit before the ring closes
              </h1>
              <p className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant lg:text-body-lg">
                Tap, mash, hold, swipe and drag through six 30-second reflex
                levels plus endless survival. Build combos for FEVER ×2 — and
                never tap the bomb.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a href="#play-stage" className="btn-primary">
                  <IconPlay className="text-title-md" />
                  <span>Play in Stage</span>
                </a>
                <a
                  href={gamePageHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  <span>Full Page</span>
                  <IconExternal className="text-label-lg" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="comic-shadow rounded-xl border-2 border-ink bg-surface-lowest p-gutter-sm">
                <div className="aspect-[4/3] overflow-hidden rounded-lg border-2 border-ink bg-surface-container lg:aspect-[5/4]">
                  <img
                    src={href("screenshot-gameplay.webp")}
                    width={720}
                    height={540}
                    fetchPriority="high"
                    alt="POW! FRUIT gameplay showing FEVER x2 mode, cat boxer mascot punching fruit circles, and cheering crowd"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </article>

          {/* Slide 2: Beat Bakery (coming soon) */}
          <article
            data-slide="1"
            hidden={active !== 1}
            className="halftone-cyan grid grid-cols-1 items-center gap-gutter-lg p-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl lg:p-gutter-xl"
          >
            <div className="flex flex-col gap-gutter-md lg:col-span-7">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="inline-flex items-center rounded-full border-2 border-ink bg-secondary-container px-gutter-md py-gutter-xs font-label text-label-sm text-on-secondary-container">
                  COMING SOON · RHYTHM TIMING
                </span>
              </div>
              <h2 className="text-balance font-display text-display-lg-mobile text-on-surface lg:text-display-lg">
                Beat Bakery — stack cakes on the exact beat
              </h2>
              <p className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant lg:text-body-lg">
                A one-button rhythm mini game where every drop lands on the
                snare. Nail perfect streaks as the kitchen tempo climbs from 95
                to 160 BPM.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a
                  href={href("games")}
                  className="btn-primary"
                >
                  <span>View Roadmap</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="comic-shadow flex aspect-[4/3] flex-col items-center justify-center gap-gutter-sm rounded-xl border-2 border-ink bg-surface-low p-gutter-xl text-center">
                <IconCake className="text-display-lg text-secondary" />
                <p className="font-headline text-headline-md text-on-surface">Beat Bakery</p>
                <p className="font-mono text-mono-md text-secondary">95 → 160 BPM</p>
              </div>
            </div>
          </article>

          {/* Slide 3: Bubble Pop Panic (coming soon) */}
          <article
            data-slide="2"
            hidden={active !== 2}
            className="halftone-gold grid grid-cols-1 items-center gap-gutter-lg p-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl lg:p-gutter-xl"
          >
            <div className="flex flex-col gap-gutter-md lg:col-span-7">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="inline-flex items-center rounded-full border-2 border-ink bg-fever-gold px-gutter-md py-gutter-xs font-label text-label-sm text-ink">
                  COMING SOON · MATCH &amp; POP PUZZLE
                </span>
              </div>
              <h2 className="text-balance font-display text-display-lg-mobile text-on-surface lg:text-display-lg">
                Bubble Pop Panic — chain colors, beat the rising tide
              </h2>
              <p className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant lg:text-body-lg">
                Fast-paced bubble-popping puzzle built for 45-second bursts.
                Trigger chain reactions and clear the board before the tide
                reaches the top.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a href={href("games")} className="btn-primary">
                  <span>Explore Collection</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="comic-shadow flex aspect-[4/3] flex-col items-center justify-center gap-gutter-sm rounded-xl border-2 border-ink bg-surface-low p-gutter-xl text-center">
                <IconBubbles className="text-display-lg text-primary" />
                <p className="font-headline text-headline-md text-on-surface">Bubble Pop Panic</p>
                <p className="font-mono text-mono-md text-primary">CHAIN COMBOS</p>
              </div>
            </div>
          </article>
        </div>

        {/* Controls bar */}
        <div className="flex items-center justify-between gap-gutter-md border-t-2 border-ink bg-surface-low px-gutter-lg py-gutter-sm">
          <div className="flex items-center gap-gutter-sm" role="group" aria-label="Choose featured slide">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                aria-pressed={active === i}
                onClick={() => show(i)}
                className="flex h-11 min-w-11 items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className={
                    active === i
                      ? "h-3 w-8 rounded-full border-2 border-ink bg-primary transition-colors"
                      : "h-3 w-3 rounded-full border-2 border-ink bg-surface-lowest transition-colors"
                  }
                />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => show(active - 1)}
              className="comic-shadow-sm inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-surface-lowest text-on-surface hover:bg-surface-container"
            >
              <IconChevronLeft className="text-title-md" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => show(active + 1)}
              className="comic-shadow-sm inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-surface-lowest text-on-surface hover:bg-surface-container"
            >
              <IconChevronRight className="text-title-md" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
