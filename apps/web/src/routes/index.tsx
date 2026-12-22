import { createFileRoute } from "@tanstack/react-router";
import { HeroCarousel } from "../components/HeroCarousel";
import { PlayStage } from "../components/PlayStage";
import { Collection } from "../components/Collection";
import { GuideSection } from "../components/GuideSection";
import {
  SITE_DESCRIPTION,
  SITE_TITLE,
  canonical,
  collectionJsonLd,
  faqItems,
  faqJsonLd,
  gameJsonLd,
  websiteJsonLd,
} from "../site";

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
    <>
      <HeroCarousel />
      <PlayStage />
      <Collection />
      <GuideSection />

      {/* Long-form SEO copy kept from the original landing page. */}
      <section className="site-prose comic-shadow mx-auto w-full max-w-7xl rounded-xl border-2 border-ink bg-surface-lowest px-gutter-lg py-gutter-md lg:px-gutter-xl">
        <h2>Why play mini games in your browser?</h2>
        <ul>
          <li><strong>No download, no sign-up</strong> — open the page and you are playing in seconds, on phone or desktop.</li>
          <li><strong>Short sessions</strong> — levels run about 30 seconds, made for quick breaks and one-more-try high scores.</li>
          <li><strong>One collection, many genres</strong> — reflex, rhythm, puzzle, runner and memory mini games under one roof, all free.</li>
          <li><strong>Saves stay with you</strong> — progress, stars and best scores are stored locally in your browser.</li>
        </ul>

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

        <h2>Frequently asked questions</h2>
        {faqItems.slice(0, 3).map((f) => (
          <article key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </article>
        ))}
      </section>
    </>
  );
}
