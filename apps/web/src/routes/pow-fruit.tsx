import { createFileRoute } from "@tanstack/react-router";
import { PlayStage } from "../components/PlayStage";
import { GuideSection } from "../components/GuideSection";
import { MotionFX } from "../components/MotionFX";
import { PromoVideo } from "../components/PromoVideo";
import {
  REDDIT_COMMUNITY_URL,
  breadcrumbJsonLd,
  canonical,
  faqItems,
  gameJsonLd,
  href,
  pageMeta,
  videoJsonLd,
} from "../site";

const title = "POW! FRUIT — Play Free Online | POW! ARCADE";
const description =
  "Play POW! FRUIT free in your browser: punch fruit circles, dodge bombs, trigger FEVER, clear six levels or survive endless mode. No download.";

export const Route = createFileRoute("/pow-fruit")({
  head: () => ({
    meta: pageMeta(title, description, "/pow-fruit"),
    links: [{ rel: "canonical", href: canonical("/pow-fruit") }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(gameJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(videoJsonLd) },
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd("POW! FRUIT", "/pow-fruit")),
      },
    ],
  }),
  component: PowFruitPage,
});

function PowFruitPage() {
  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-gutter-md pt-gutter-lg text-center lg:px-gutter-lg">
        <p className="font-label text-label-sm text-primary">
          FEATURED GAME #1 · PLAYABLE NOW · FREE
        </p>
        <h1 className="text-balance font-display text-display-md-mobile text-on-surface lg:text-display-md">
          POW! FRUIT — punch the fruit before the ring closes
        </h1>
        <p className="mx-auto max-w-2xl text-pretty font-body text-body-lg text-on-surface-variant">
          A 30-second reflex arcade game: tap, mash, hold, swipe and drag
          fruit circles, never tap the bomb, and chase FEVER double score
          through six levels plus endless survival.
        </p>
      </section>

      <MotionFX />
      <PlayStage />
      <PromoVideo compact />
      <GuideSection />

      <section className="site-prose comic-shadow mx-auto w-full max-w-7xl rounded-xl border-2 border-ink bg-surface-lowest px-gutter-lg py-gutter-md lg:px-gutter-xl">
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
        <figure>
          <img
            src={href("screenshot-gameplay.webp")}
            width={720}
            height={540}
            loading="lazy"
            alt="POW! FRUIT gameplay screenshot: round-faced cat boxer mascot punching fruit circles during FEVER x2 with a cheering crowd"
          />
          <figcaption>
            Real gameplay: FEVER ×2, combo counter and the atmosphere crowd.
          </figcaption>
        </figure>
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
        <h2>POW! FRUIT questions</h2>
        {faqItems.slice(3, 5).map((f) => (
          <article key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </article>
        ))}
        <p>
          <a href={href("how-to-play")}>Full how-to-play guide</a> ·{" "}
          <a href={href("games")}>More mini games in the collection</a> ·{" "}
          <a href={REDDIT_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">
            Community &amp; high scores on Reddit
          </a>
        </p>
      </section>
    </>
  );
}
