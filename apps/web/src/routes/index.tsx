import { createFileRoute } from "@tanstack/react-router";
import { BigHero } from "../components/BigHero";
import { PlayStage } from "../components/PlayStage";
import { Collection } from "../components/Collection";
import { MotionFX } from "../components/MotionFX";
import { PromoVideo } from "../components/PromoVideo";
import {
  PLAYGAMA_URL,
  REDDIT_COMMUNITY_URL,
  SITE_DESCRIPTION,
  SITE_TITLE,
  canonical,
  collectionJsonLd,
  faqItems,
  gameJsonLd,
  href,
  pageMeta,
  videoJsonLd,
  websiteJsonLd,
} from "../site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(SITE_TITLE, SITE_DESCRIPTION, "/"),
    links: [{ rel: "canonical", href: canonical("/") }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(websiteJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(collectionJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(gameJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(videoJsonLd) },
    ],
  }),
  component: HomePage,
});

/** Home = hero + featured playable game + game wall + short pitch.
 *  Deep content lives on /pow-fruit, /games, /how-to-play, /faq, /platforms. */
function HomePage() {
  return (
    <>
      <MotionFX />
      <BigHero />
      <PromoVideo />
      <PlayStage />
      <Collection />

      <section data-reveal className="site-prose comic-shadow mx-auto w-full max-w-7xl rounded-xl border-2 border-ink bg-surface-lowest px-gutter-lg py-gutter-md lg:px-gutter-xl">
        <h2>Why play mini games in your browser?</h2>
        <ul>
          <li><strong>No download, no sign-up</strong> — open the page and you are playing in seconds, on phone or desktop.</li>
          <li><strong>Short sessions</strong> — levels run about 30 seconds, made for quick breaks and one-more-try high scores.</li>
          <li><strong>One collection, many genres</strong> — reflex, rhythm, puzzle, runner and memory mini games under one roof, all free.</li>
          <li><strong>Saves stay with you</strong> — progress, stars and best scores are stored locally in your browser.</li>
        </ul>
        <h2>Frequently asked questions</h2>
        {faqItems.slice(0, 2).map((f) => (
          <article key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </article>
        ))}
        <p>
          <a href={href("pow-fruit")}>POW! FRUIT detail, levels &amp; screenshots</a> ·{" "}
          <a href={href("how-to-play")}>How to play</a> ·{" "}
          <a href={href("platforms")}>Where to play &amp; community</a> ·{" "}
          <a href={href("faq")}>All FAQ</a> ·{" "}
          <a href={PLAYGAMA_URL} target="_blank" rel="noopener noreferrer">
            Play on Playgama
          </a> ·{" "}
          <a href={REDDIT_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">
            r/pow_fruit_dev on Reddit
          </a>
        </p>
      </section>
    </>
  );
}
