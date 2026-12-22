import { href } from "../site";
import { GameBadges } from "./Badges";
import { IconPlay } from "./Icons";
import { Marquee } from "./Marquee";

/** Kinetic title letters: stagger pop-in. Split spans are aria-hidden;
 *  the h1 aria-label carries the full text for screen readers/SEO. */
function KineticWord({ word, className, offset }: { word: string; className: string; offset: number }) {
  return (
    <span className={className} aria-hidden="true">
      {word.split("").map((ch, i) => (
        <span
          key={i}
          className="kinetic-letter"
          style={{ animationDelay: `${(offset + i) * 55}ms` }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

const stickers = [
  { emoji: "🍓", cls: "left-[4%] top-[12%] hidden md:block", delay: "0s", speed: "0.32", cursor: "16" },
  { emoji: "🍊", cls: "right-[6%] top-[16%] hidden md:block", delay: "-2s", speed: "0.22", cursor: "12" },
  { emoji: "🍇", cls: "bottom-[14%] left-[8%] hidden lg:block", delay: "-4s", speed: "0.42", cursor: "20" },
  { emoji: "⭐", cls: "bottom-[20%] right-[4%] hidden lg:block", delay: "-1s", speed: "0.28", cursor: "14" },
];

/** Full-viewport candy hero: giant kinetic brand title, real-render art,
 *  multi-layer parallax (bg stripes slow / stickers mid / art front),
 *  cursor parallax on fine pointers. Motion, no flashing. */
export function BigHero() {
  return (
    <div className="w-full min-w-0">
      <section className="hero-bg relative overflow-hidden border-b-2 border-ink">
        <div aria-hidden="true" data-parallax="0.18" className="hero-layer-bg" />
        {stickers.map((s) => (
          <span
            key={s.emoji}
            aria-hidden="true"
            data-parallax={s.speed}
            data-cursor={s.cursor}
            className={`hero-sticker-wrap ${s.cls}`}
          >
            <span className="hero-sticker" style={{ animationDelay: s.delay }}>
              {s.emoji}
            </span>
          </span>
        ))}

        <div className="hero-grid relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-gutter-lg px-gutter-md py-gutter-xl lg:grid-cols-12 lg:px-gutter-lg">
          <div data-parallax="0.06" data-cursor="4" className="flex flex-col items-start gap-gutter-md lg:col-span-7">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs rounded-full border-2 border-ink bg-surface-lowest px-gutter-md py-gutter-xs font-label text-label-sm text-on-surface">
                <span className="inline-block h-2 w-2 rounded-full border border-ink bg-punch-pink" />
                FREE MINI GAMES · NO DOWNLOAD
              </span>
              <GameBadges playable />
            </div>

            <h1
              className="hero-title font-display"
              aria-label="POW! ARCADE — Free mini games to play in your browser"
            >
              <KineticWord word="POW!" className="hero-word-pow" offset={0} />{" "}
              <KineticWord word="ARCADE" className="hero-word-arcade" offset={4} />
              <span className="hero-subtitle" aria-hidden="true">
                Free mini games to play in your browser
              </span>
            </h1>

            <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant lg:text-title-md">
              A candy-bright collection of 30-second browser games. First up:
              POW! FRUIT — punch the fruit, dodge the bomb, chase FEVER ×2.
              No download, no sign-up, phone or desktop.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a href="#play-stage" data-magnetic className="btn-primary min-h-14 px-gutter-xl text-title-md">
                <IconPlay className="text-headline-md" />
                <span>Play POW! FRUIT</span>
              </a>
              <a href={href("games")} data-magnetic className="btn-ghost min-h-14 text-title-md">
                Browse games
              </a>
            </div>

            <dl className="hero-stats" aria-label="POW! FRUIT at a glance">
              <div>
                <dt>Levels</dt>
                <dd><span data-count="6">6</span></dd>
              </div>
              <div>
                <dt>Gestures</dt>
                <dd><span data-count="5">5</span></dd>
              </div>
              <div>
                <dt>Seconds a level</dt>
                <dd><span data-count="30">30</span></dd>
              </div>
              <div>
                <dt>Endless mode</dt>
                <dd aria-hidden="true">∞</dd>
              </div>
            </dl>
          </div>

          <div data-parallax="-0.05" data-cursor="9" className="relative lg:col-span-5">
            <div className="comic-shadow-lg rotate-2 rounded-xl border-2 border-ink bg-surface-lowest p-gutter-sm">
              <img
                src={href("screenshot-gameplay.webp")}
                width={720}
                height={540}
                fetchPriority="high"
                alt="POW! FRUIT gameplay: round-faced cat boxer mascot punching fruit circles in FEVER x2 mode with a cheering crowd"
                className="aspect-[4/3] w-full rounded-lg border-2 border-ink object-cover object-center"
              />
            </div>
            <span aria-hidden="true" className="badge-sticker absolute -left-2 -top-3 -rotate-6 bg-fever-gold px-3 py-1 text-title-md text-ink">
              FEVER ×2!
            </span>
            <span aria-hidden="true" className="badge-sticker absolute -bottom-3 right-4 rotate-3 bg-ink px-3 py-1 text-label-lg text-fever-gold">
              PUNCH THE FRUIT!
            </span>
          </div>
        </div>
      </section>
      <Marquee />
    </div>
  );
}
