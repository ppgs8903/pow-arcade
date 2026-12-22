import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { GamesGrid } from "../components/GamesGrid";
import {
  SITE_DESCRIPTION,
  SITE_TITLE,
  canonical,
  collectionJsonLd,
  gamePageHref,
  href,
  faqItems,
  faqJsonLd,
  gameJsonLd,
  websiteJsonLd,
} from "../site";

// The game is client-only (canvas/audio/localStorage); lazy-load it so the
// prerendered landing content stays light and crawlable.
const GameApp = lazy(() => import("@pow-arcade/pow-fruit"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { property: "og:url", content: canonical("/") },
    ],
    links: [{ rel: "canonical", href: canonical("/") }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(websiteJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(collectionJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(gameJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd) },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main className="site-prose mx-auto max-w-[760px] px-4 pb-12 pt-7 font-site text-[16px] leading-[1.65] text-ink sm:px-5 sm:text-[17px]">
      <section className="text-center">
        <h1>POW! ARCADE — a free online mini games collection</h1>
        <p className="text-center text-[17px] sm:text-[19px]">
          Bite-size browser arcade games, playable instantly with no
          download and no sign-up. Start with the featured first game,{" "}
          <strong>POW! FRUIT</strong>, and watch the collection grow — rhythm,
          puzzle, runner and music mini games are on the way.
        </p>
        <p className="my-5 flex flex-wrap items-center justify-center gap-3">
          <a className="cta-play cta-play-big" href="#play">
            ▶ Play POW! FRUIT free
          </a>{" "}
          <a className="cta-ghost" href={href("games")}>
            Browse the collection
          </a>
        </p>
      </section>

      <section aria-label="Mini games in the POW! ARCADE collection">
        <h2>The collection</h2>
        <GamesGrid />
      </section>

      <section id="play" aria-label="Play POW! FRUIT online" className="my-6 scroll-mt-4">
        <h2>Featured game: POW! FRUIT — the fruit punching game</h2>
        <p>
          Punch fruit circles before their rings close. Tap, mash, hold,
          swipe and drag your way through six 30-second levels and an endless
          survival mode — right here in your browser.
        </p>
        <Suspense fallback={<p className="py-14 text-center font-extrabold">Loading game…</p>}>
          <GameApp />
        </Suspense>
        <p>
          <a href={gamePageHref}>Open POW! FRUIT on its own page ↗</a>
        </p>
      </section>

      <figure className="mx-auto my-7 text-center">
        <img
          src={href("screenshot-gameplay.png")}
          width={720}
          height={1280}
          loading="lazy"
          className="mx-auto h-auto w-[min(360px,88vw)] rounded-[22px] border-4 border-ink shadow-[6px_8px_0_rgba(25,20,35,.25)]"
          alt="POW! FRUIT gameplay screenshot from the POW! ARCADE mini games collection — free online fruit punching game with tap, mash, hold and swipe fruit circles, FEVER double score and a cheering crowd, playable in your browser with no download"
        />
        <figcaption className="mt-3 text-[15px] text-[#555]">
          FEVER mode in POW! FRUIT: mash the golden fruit, hold, swipe —
          and never tap the bomb.
        </figcaption>
      </figure>

      <section>
        <h2>Why play mini games in your browser?</h2>
        <ul>
          <li><strong>No download, no sign-up</strong> — open the page and you are playing in seconds, on phone or desktop.</li>
          <li><strong>Short sessions</strong> — levels run about 30 seconds, made for quick breaks and one-more-try high scores.</li>
          <li><strong>One collection, many genres</strong> — reflex, rhythm, puzzle, runner and memory mini games under one roof, all free.</li>
          <li><strong>Saves stay with you</strong> — progress, stars and best scores are stored locally in your browser.</li>
        </ul>
      </section>

      <section>
        <h2>How POW! FRUIT works</h2>
        <p>
          Fruit circles pop up at six spots with shrinking timer rings that
          turn red as time runs out. Each circle asks for a different move:
          a quick <strong>tap</strong> punch, a golden fruit to{" "}
          <strong>mash</strong> two or three times, a <strong>hold</strong>{" "}
          to charge up, a <strong>swipe</strong> along the arrow, or a{" "}
          <strong>drag</strong> into the star ring. Bombs are the trap —
          leave them alone and they expire safely for points; tap one and
          your combo breaks.
        </p>
        <p>
          Chaining hits builds your combo and fills the FEVER meter for
          double score, a crowd gathers to cheer as the run heats up, and
          power-ups rotate in: slow-mo, screen clear, double points and a
          shield. Difficulty is set by an algorithm, not fixed numbers — it
          ramps with time and adjusts to your accuracy.
        </p>
        <h3>Six levels plus endless survival</h3>
        <ul>
          <li><strong>Circle Pop</strong> — pure tap circles to learn the rings.</li>
          <li><strong>Mash Madness</strong> — golden fruit that needs repeated taps, evenly spaced, never more than one at a time.</li>
          <li><strong>Hold &amp; Drag</strong> — charge holds and drag fruit to the star.</li>
          <li><strong>Swipe Slice</strong> — directional swipes.</li>
          <li><strong>Bomb Party</strong> — everything mixed, with bombs.</li>
          <li><strong>Dopamine Finale</strong> — the densest mix at 148 BPM.</li>
          <li><strong>Endless mode</strong> — your score constantly drains; at zero the run ends. How long can you survive?</li>
        </ul>
      </section>

      <section>
        <h2>Frequently asked questions</h2>
        {faqItems.slice(0, 3).map((f) => (
          <article key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </article>
        ))}
        <p>
          <a href={href("games")}>All mini games</a> · <a href={href("faq")}>Read the full FAQ</a> ·{" "}
          <a href={href("how-to-play")}>How to play POW! FRUIT</a>
        </p>
      </section>
    </main>
  );
}
