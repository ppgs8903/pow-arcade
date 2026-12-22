import { useEffect, useRef, useState } from "react";
import { collectionGames, href } from "../site";
import { GameBadges } from "./Badges";
import { IconClose, IconMenu, IconPlay } from "./Icons";

const links = [
  { label: "How to Play", path: "how-to-play", href: href("how-to-play") },
  { label: "Platforms", path: "platforms", href: href("platforms") },
  { label: "FAQ", path: "faq", href: href("faq") },
  { label: "Blog", path: "blog", href: href("blog") },
];

/** Current path segment ("" = home), read on mount — header lives in the
 *  root shell, outside router state, so location is the source of truth. */
function usePathSegment() {
  const [seg, setSeg] = useState("");
  useEffect(() => {
    const base = href("/").replace(/\/$/, "");
    const rest = window.location.pathname.startsWith(base)
      ? window.location.pathname.slice(base.length)
      : window.location.pathname;
    setSeg(rest.replace(/^\/+|\/+$/g, "").split("/")[0] ?? "");
  }, []);
  return seg;
}

/** Games dropdown: POW! FRUIT playable + roadmap titles. Real <a href> items
 *  (crawlable), Escape / click-outside closes, aria-expanded on the button. */
function GamesDropdown({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        aria-current={active ? "page" : undefined}
        className={`nav-link ${open ? "nav-link-open" : active ? "nav-link-active" : ""}`}
      >
        Games <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      {open && (
        <div className="comic-shadow absolute left-0 top-full z-40 mt-2 w-72 rounded-xl border-2 border-ink bg-surface-lowest p-gutter-sm text-on-surface">
          {collectionGames.map((g) => {
            const playable = g.status === "playable";
            return (
              <a
                key={g.slug}
                href={playable ? href("pow-fruit") : href("games") + `#game-${g.slug}`}
                onClick={() => setOpen(false)}
                className="dropdown-item flex min-h-11 items-center justify-between gap-gutter-sm rounded-lg px-gutter-sm py-gutter-xs no-underline"
              >
                <span>
                  <span className="dropdown-name block font-headline text-label-lg text-on-surface">{g.name}</span>
                  <span className="block font-body text-label-sm text-on-surface-variant">
                    {playable ? "Playable now" : "Coming soon"} · {g.genre}
                  </span>
                </span>
                <GameBadges playable={playable} />
              </a>
            );
          })}
          <a
            href={href("games")}
            onClick={() => setOpen(false)}
            className="dropdown-item mt-1 block rounded-lg border-t-2 border-ink px-gutter-sm py-gutter-sm font-label text-label-md text-primary no-underline"
          >
            All games →
          </a>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const seg = usePathSegment();
  const gamesActive = seg === "games" || seg === "pow-fruit";

  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink bg-inverse-surface text-inverse-on-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm lg:px-gutter-lg lg:py-gutter-md">
        <a
          href={href("/")}
          className="flex items-center gap-gutter-sm rounded-sm no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fever-gold"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-surface bg-punch-pink font-display text-headline-md leading-none text-on-primary">
            P!
          </span>
          <span className="font-headline text-headline-md tracking-wide text-fever-gold">
            POW! ARCADE
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-gutter-sm md:flex">
          <GamesDropdown active={gamesActive} />
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              aria-current={seg === l.path ? "page" : undefined}
              className={`nav-link ${seg === l.path ? "nav-link-active" : ""}`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={href("/") + "#play-stage"}
            className="inline-flex items-center gap-gutter-xs whitespace-nowrap rounded-full border-2 border-surface bg-primary px-gutter-md py-gutter-xs font-label text-label-md text-on-primary no-underline hover:brightness-110"
          >
            <IconPlay className="text-label-lg" />
            <span>Play Now</span>
          </a>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-gutter-sm md:hidden">
          <a
            href={href("/") + "#play-stage"}
            className="inline-flex items-center gap-gutter-xs whitespace-nowrap rounded-full border-2 border-surface bg-primary px-gutter-md py-gutter-xs font-label text-label-sm text-on-primary no-underline"
          >
            <IconPlay className="text-label-md" />
            <span>Play</span>
          </a>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-surface-lowest text-on-surface"
          >
            {open ? <IconClose className="text-title-md" /> : <IconMenu className="text-title-md" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          id="mobile-drawer"
          aria-label="Mobile Navigation"
          className="flex flex-col gap-gutter-sm border-t-2 border-ink bg-surface-lowest px-gutter-md py-gutter-md text-on-surface md:hidden"
        >
          <span className="px-gutter-md font-label text-label-sm text-on-surface-variant">GAMES</span>
          {collectionGames.map((g) => {
            const playable = g.status === "playable";
            return (
              <a
                key={g.slug}
                href={playable ? href("pow-fruit") : href("games") + `#game-${g.slug}`}
                onClick={() => setOpen(false)}
                className="mobile-nav-link flex min-h-11 items-center justify-between gap-gutter-sm rounded-lg px-gutter-md py-gutter-xs font-label text-label-lg text-on-surface no-underline"
              >
                <span>{g.name}</span>
                <GameBadges playable={playable} />
              </a>
            );
          })}
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={seg === l.path ? "page" : undefined}
              className={`mobile-nav-link rounded-lg px-gutter-md py-gutter-xs font-label text-label-lg text-on-surface no-underline ${seg === l.path ? "mobile-nav-active" : ""}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
