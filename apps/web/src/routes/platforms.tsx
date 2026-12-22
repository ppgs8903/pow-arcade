import { createFileRoute } from "@tanstack/react-router";
import {
  REDDIT_COMMUNITY_URL,
  breadcrumbJsonLd,
  canonical,
  href,
  pageMeta,
} from "../site";

const title = "Where to Play POW! ARCADE — Browser & Reddit";
const description =
  "Play POW! ARCADE free in any browser today and join r/pow_fruit_dev on Reddit. CrazyGames, Poki and other portal editions are in preparation.";

export const Route = createFileRoute("/platforms")({
  head: () => ({
    meta: pageMeta(title, description, "/platforms"),
    links: [{ rel: "canonical", href: canonical("/platforms") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd("Platforms", "/platforms")),
      },
    ],
  }),
  component: PlatformsPage,
});

const portals = [
  { name: "CrazyGames", note: "Portal edition prepared; submission in progress." },
  { name: "Poki", note: "Curated partnership application in preparation." },
  { name: "Playgama", note: "Bridge build prepared for multi-portal distribution." },
  { name: "GamePix", note: "SDK build prepared; store listing in preparation." },
  { name: "GameMonetize", note: "SDK build prepared; activation pending." },
  { name: "YouTube Playables", note: "Adapter prepared; not yet applied." },
];

function PlatformsPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-gutter-lg px-gutter-md lg:px-gutter-lg">
      <section className="text-center">
        <h1 className="font-display text-display-md-mobile text-on-surface lg:text-display-md">
          Where to play
        </h1>
        <p className="mx-auto max-w-2xl font-body text-body-lg text-on-surface-variant">
          The collection is live in your browser right now — no download, no
          sign-up. Community and portal editions are rolling out next.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
        <article className="comic-shadow halftone-pink flex flex-col gap-gutter-sm rounded-xl border-2 border-ink bg-surface-lowest p-gutter-lg">
          <span className="font-label text-label-sm text-primary">LIVE NOW</span>
          <h2 className="font-headline text-headline-md text-on-surface">Web browser</h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Play POW! FRUIT on this site on phone or desktop. Progress, stars
            and best scores save locally in your browser.
          </p>
          <a href={href("pow-fruit") + "#play-stage"} className="btn-primary self-start">
            Play POW! FRUIT
          </a>
        </article>

        <article className="comic-shadow halftone-cyan flex flex-col gap-gutter-sm rounded-xl border-2 border-ink bg-surface-lowest p-gutter-lg">
          <span className="font-label text-label-sm text-secondary">COMMUNITY LIVE</span>
          <h2 className="font-headline text-headline-md text-on-surface">Reddit · r/pow_fruit_dev</h2>
          <p className="font-body text-body-md text-on-surface-variant">
            The official community for high scores, bug reports, feedback and
            development updates. The in-feed Reddit edition is in review
            preparation — join now to follow the launch.
          </p>
          <a
            href={REDDIT_COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost self-start"
          >
            Join r/pow_fruit_dev
          </a>
        </article>
      </section>

      <section className="site-prose comic-shadow rounded-xl border-2 border-ink bg-surface-lowest px-gutter-lg py-gutter-md lg:px-gutter-xl">
        <h2>Portal editions in preparation</h2>
        <p>
          Each POW! ARCADE game is built once and adapted per platform, so the
          same POW! FRUIT can launch on game portals with their own saves,
          leaderboards and ads. These editions are prepared but not live yet —
          we will link them here as each one launches.
        </p>
        <ul>
          {portals.map((p) => (
            <li key={p.name}>
              <strong>{p.name}</strong> — {p.note}
            </li>
          ))}
        </ul>
        <p>
          <a href={href("games")}>Browse the collection</a> ·{" "}
          <a href={href("faq")}>Collection FAQ</a>
        </p>
      </section>
    </div>
  );
}
