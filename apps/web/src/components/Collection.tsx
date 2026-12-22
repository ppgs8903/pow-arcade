import { useMemo, useState } from "react";
import { collectionGames, gamePageHref } from "../site";
import { IconExternal, IconSearch } from "./Icons";

/** Genre filter tags per game slug (roadmap titles carry one, POW! FRUIT has two). */
const gameTags: Record<string, string[]> = {
  "pow-fruit": ["live", "reflex", "rhythm"],
  "beat-bakery": ["rhythm"],
  "bubble-pop-panic": ["puzzle"],
  "star-dash": ["runner"],
  "memory-melody": ["memory"],
};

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
        {collectionGames.map((g) => {
          const playable = g.status === "playable";
          return (
            <article
              key={g.slug}
              hidden={!visibleSlugs.has(g.slug)}
              className={`comic-shadow flex h-full flex-col justify-between gap-gutter-md rounded-xl border-2 border-ink bg-surface-lowest p-gutter-lg ${
                playable ? "halftone-pink" : ""
              }`}
            >
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span
                    className={`font-label text-label-sm ${
                      playable ? "text-primary" : "text-secondary"
                    }`}
                  >
                    {g.genre.toUpperCase()}
                  </span>
                  {playable && (
                    <span className="whitespace-nowrap rounded-full border-2 border-ink bg-primary-container px-gutter-sm py-gutter-xs font-label text-label-sm text-on-primary-container">
                      Playable Now
                    </span>
                  )}
                </div>
                <h3 className="font-headline text-headline-md text-on-surface">{g.name}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{g.blurb}</p>
              </div>
              {playable ? (
                <div className="flex items-center gap-gutter-sm">
                  <a href={playHref} className="btn-primary flex-1 py-gutter-xs text-label-md">
                    Load in Stage
                  </a>
                  <a
                    href={gamePageHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${g.name} in a new tab`}
                    className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-surface-lowest px-gutter-md py-gutter-xs font-label text-label-md text-on-surface no-underline"
                  >
                    <IconExternal className="text-title-md" />
                  </a>
                </div>
              ) : (
                <span className="self-start rounded-full border-2 border-ink bg-secondary-container px-gutter-md py-gutter-xs font-label text-label-sm text-on-secondary-container">
                  Coming Soon
                </span>
              )}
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
