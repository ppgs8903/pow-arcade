import { createFileRoute } from "@tanstack/react-router";
import { Collection } from "../components/Collection";
import { canonical, collectionJsonLd, href } from "../site";

const title = "Mini Games Collection — POW! ARCADE Free Browser Arcade Games";
const description =
  "Browse the POW! ARCADE mini games collection: play POW! FRUIT free in your browser now, with rhythm, puzzle, runner and music memory mini games coming soon. No download, no sign-up.";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical("/games") },
    ],
    links: [{ rel: "canonical", href: canonical("/games") }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(collectionJsonLd) },
    ],
  }),
  component: Games,
});

function Games() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-gutter-lg px-gutter-md lg:px-gutter-lg">
      <section className="text-center">
        <h1 className="font-display text-display-md-mobile text-on-surface lg:text-display-md">
          POW! ARCADE mini games
        </h1>
        <p className="mx-auto max-w-2xl font-body text-body-lg text-on-surface-variant">
          A growing collection of free online mini games for your browser — no
          download, no sign-up, short sessions on phone or desktop. POW! FRUIT
          is playable now; the rest of the collection is in the oven.
        </p>
      </section>

      <Collection headingLevel="h2" heading="The Collection" playHref={href("/") + "#play-stage"} />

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
          <a href={href("/")}>Play the featured game</a> ·{" "}
          <a href={href("how-to-play")}>How to play POW! FRUIT</a> ·{" "}
          <a href={href("faq")}>Collection FAQ</a>
        </p>
      </section>
    </main>
  );
}
