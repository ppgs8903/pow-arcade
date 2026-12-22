import { useMemo, useState, type CSSProperties } from "react";
import { collectionGames, gamePageHref, href } from "../site";
import { IconExternal, IconSearch } from "./Icons";
import { GameBadges } from "./Badges";

/** Genre filter tags per game slug (roadmap titles carry one, POW! FRUIT has two). */
const gameTags: Record<string, string[]> = {
  "pow-fruit": ["live", "reflex", "rhythm"],
  "beat-bakery": ["rhythm"],
  "bubble-pop-panic": ["puzzle"],
  "star-dash": ["runner"],
  "memory-melody": ["memory"],
};

/** Cover art per game. POW! FRUIT: real-render screenshots crossfading.
 *  Coming-soon titles: candy gradient + emoji, clearly not screenshots. */
const covers: Record<string, { emoji: string; a: string; b: string }> = {
  "beat-bakery": { emoji: "🧁", a: "#ff9ec7", b: "#7b5cff" },
  "bubble-pop-panic": { emoji: "🫧", a: "#18c8e8", b: "#6347ff" },
  "star-dash": { emoji: "⭐", a: "#ffc82c", b: "#ff2e88" },
  "memory-melody": { emoji: "🎵", a: "#7b5cff", b: "#18c8e8" },
};
const powShots = [
  { src: "blog/pow-fruit-fever.webp", alt: "POW! FRUIT gameplay screenshot: FEVER x2, punching fruit circles with a cheering crowd" },
  { src: "blog/pow-fruit-home.webp", alt: "POW! FRUIT home screen screenshot: round-faced cat boxer mascot and level select" },
  { src: "blog/pow-fruit-endless.webp", alt: "POW! FRUIT endless mode screenshot: draining score gauge and fruit circles" },
];

const filters = [
  { id: "all", label: "All" },
  { id: "live", label: "Playable Now" },
  { id: "reflex", label: "Reflex" },
  { id: "rhythm", label: "Rhythm" },
  { id: "puzzle", label: "Puzzle" },
  { id: "runner", label: "Runner" },
  { id: "memory", label: "Memory" },
];

export function Collection({
  id = "collection",
  heading = "The Collection",
  headingLevel = "h2",
  playHref = "#play-stage",
}: {
  id?: string;
  heading?: string;
  headingLevel?: "h1" | "h2";
  playHref?: string;
}) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return collectionGames.filter((g) => {
      const tags = gameTags[g.slug] ?? [];
      const matchFilter = filter === "all" || tags.includes(filter);
      const matchSearch =
        !q ||
        g.name.toLowerCase().includes(q) ||
        g.genre.toLowerCase().includes(q) ||
        g.blurb.toLowerCase().includes(q) ||
        tags.some((t) => t.includes(q));
      return matchFilter && matchSearch;
    });
  }, [filter, query]);

  const visibleSlugs = new Set(visible.map((g) => g.slug));
  const Heading = headingLevel;

  return (
    <section
      id={id}
      className="mx-auto flex w-full max-w-7xl flex-col gap-gutter-lg px-gutter-md lg:px-gutter-lg"
    >
      <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
        <div>
          <Heading className="font-display text-display-md-mobile text-on-surface lg:text-display-md">
            {heading}
          </Heading>
          <p className="font-body text-body-md text-on-surface-variant">
            Filter by genre or search — every title runs pure HTML in your browser.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-title-md text-on-surface-variant" />
          <input
            id="game-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mini games..."
            aria-label="Search mini games"
            className="min-h-11 w-full rounded-full border-2 border-ink bg-surface-lowest py-gutter-xs pl-10 pr-gutter-md font-body text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-ink"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter games by genre">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={
              filter === f.id
                ? "comic-shadow-sm min-h-11 rounded-full border-2 border-ink bg-primary px-gutter-md py-gutter-xs font-label text-label-sm text-on-primary"
                : "min-h-11 rounded-full border-2 border-ink bg-surface-lowest px-gutter-md py-gutter-xs font-label text-label-sm text-on-surface"
            }
          >
            {f.id === "all" ? `${f.label} (${collectionGames.length})` : f.label}
          </button>
        ))}
      </div>

      <div id="games-grid" className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
        {collectionGames.map((g, gi) => {
          const playable = g.status === "playable";
          return (
            <article
              key={g.slug}
              data-tilt
              data-reveal
              data-reveal-delay={gi * 80}
              id={`game-${g.slug}`}
              hidden={!visibleSlugs.has(g.slug)}
              className="game-card tilt-card comic-shadow flex h-full flex-col rounded-xl border-2 border-ink bg-surface-lowest"
            >
              <div className="game-cover">
                <span className="cover-badges">
                  <GameBadges playable={playable} />
                </span>
                {playable ? (
                  powShots.map((shot) => (
                    <img
                      key={shot.src}
                      src={href(shot.src)}
                      width={720}
                      height={1280}
                      loading="lazy"
                      alt={shot.alt}
                      className="cover-slide"
                    />
                  ))
                ) : (
                  <div
                    className="cover-soon"
                    role="img"
                    aria-label={`${g.name} coming soon cover art`}
                    style={{ "--cover-a": covers[g.slug]?.a, "--cover-b": covers[g.slug]?.b } as CSSProperties}
                  >
                    <span className="cover-emoji" aria-hidden="true">{covers[g.slug]?.emoji ?? "🎮"}</span>
                    <span className="badge-sticker bg-ink text-fever-gold">COMING SOON</span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-gutter-sm p-gutter-lg">
                <span className={`font-label text-label-sm ${playable ? "text-primary" : "text-secondary"}`}>
                  {g.genre.toUpperCase()}
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">{g.name}</h3>
                <p className="flex-1 font-body text-body-md text-on-surface-variant">{g.blurb}</p>
                {playable ? (
                  <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                    <a href={playHref} className="btn-primary flex-1 py-gutter-xs text-label-md">
                      ▶ Play now
                    </a>
                    <a
                      href={gamePageHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${g.name} in a new tab`}
                      className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-ink bg-surface-lowest px-gutter-md py-gutter-xs font-label text-label-md text-on-surface no-underline hover:bg-surface-low"
                    >
                      <IconExternal className="text-title-md" />
                    </a>
                  </div>
                ) : (
                  <span className="self-start rounded-full border-2 border-ink bg-secondary-container px-gutter-md py-gutter-xs font-label text-label-sm text-on-secondary-container">
                    In the oven 🧑‍🍳
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {visible.length === 0 && (
        <p className="rounded-xl border-2 border-ink bg-surface-low p-gutter-lg text-center font-body text-body-md text-on-surface-variant">
          No mini games match that filter. Try &quot;All&quot; or clear your search.
        </p>
      )}
    </section>
  );
}
