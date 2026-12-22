import { useState } from "react";
import { href } from "../site";
import { IconClose, IconMenu, IconPlay } from "./Icons";

const links = [
  { label: "Games", href: href("games") },
  { label: "POW! FRUIT", href: href("pow-fruit") },
  { label: "How to Play", href: href("how-to-play") },
  { label: "Platforms", href: href("platforms") },
  { label: "FAQ", href: href("faq") },
  { label: "Blog", href: href("blog") },
];

export function Header() {
  const [open, setOpen] = useState(false);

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
        <nav aria-label="Primary" className="hidden items-center gap-gutter-lg md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-label text-label-md text-inverse-on-surface no-underline transition-colors hover:text-fever-gold"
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
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-gutter-md py-gutter-xs font-label text-label-lg text-on-surface no-underline hover:bg-surface-low"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
