import { createFileRoute } from "@tanstack/react-router";
import { Collection } from "../components/Collection";
import { PageHero, ShotGallery } from "../components/PageHero";
import { breadcrumbJsonLd, canonical, collectionJsonLd, href, pageMeta } from "../site";

const title = "Mini Games Collection | POW! ARCADE";
const description =
  "Browse the POW! ARCADE collection: play POW! FRUIT free in your browser now, with rhythm, puzzle, runner and music games coming soon.";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: pageMeta(title, description, "/games"),
    links: [{ rel: "canonical", href: canonical("/games") }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(collectionJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd("Mini games", "/games")) },
    ],
  }),
  component: Games,
});

function Games() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-gutter-lg px-gutter-md pt-gutter-lg lg:px-gutter-lg">
      <PageHero
        kicker="🎮 THE COLLECTION"
        emoji="🍓"
        title="POW! ARCADE mini games"
        lead="A growing collection of free online mini games for your browser — no download, no sign-up, short sessions on phone or desktop. POW! FRUIT is playable now; the rest of the collection is in the oven."
      />

      <section aria-label="POW! FRUIT screenshots" className="flex flex-col gap-gutter-md">
        <h2 className="text-center font-display text-headline-lg text-on-surface">
          🔥 POW! FRUIT — screenshots
        </h2>
        <ShotGallery base={href} />
      </section>

      <Collection headingLevel="h2" heading="Pick your game" playHref={href("/") + "#play-stage"} />

      <section className="site-prose comic-shadow rounded-xl border-2 border-ink bg-surface-lowest px-gutter-lg py-gutter-md lg:px-gutter-xl">
        <h2>How the collection grows</h2>
        <p>
          Every POW! ARCADE title is a self-contained mini game built on the
          same engine shell: portrait touch-first play, synthesized music and
          sound, English and Chinese, and local saves. New games join the
          grid above as they launch — games marked coming soon are roadmap
          teasers, not playable yet.
        </p>
        <p>
          <a href={href("pow-fruit")}>POW! FRUIT detail &amp; play</a> ·{" "}
          <a href={href("platforms")}>Where to play</a> ·{" "}
          <a href={href("how-to-play")}>How to play POW! FRUIT</a> ·{" "}
          <a href={href("faq")}>Collection FAQ</a>
        </p>
      </section>
    </div>
  );
}
