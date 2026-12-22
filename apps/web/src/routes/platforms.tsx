import { createFileRoute } from "@tanstack/react-router";
import {
  PLAYGAMA_URL,
  REDDIT_COMMUNITY_URL,
  breadcrumbJsonLd,
  canonical,
  href,
  pageMeta,
} from "../site";
import { PageHero } from "../components/PageHero";

const title = "Where to Play POW! ARCADE — Browser, Playgama & Reddit";
const description =
  "Play POW! ARCADE free in any browser today, on Playgama, and join r/pow_fruit_dev on Reddit. CrazyGames, Poki and other portal editions are in preparation.";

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
  { name: "CrazyGames", emoji: "🎮", tint: "tint-pink", note: "Portal edition prepared; submission in progress." },
  { name: "Poki", emoji: "🕹️", tint: "tint-cyan", note: "Curated partnership application in preparation." },
  { name: "GamePix", emoji: "🧩", tint: "tint-gold", note: "SDK build prepared; store listing in preparation." },
  { name: "GameMonetize", emoji: "💰", tint: "tint-pink", note: "SDK build prepared; activation pending." },
  { name: "YouTube Playables", emoji: "▶️", tint: "tint-cyan", note: "Adapter prepared; not yet applied." },
];

function PlatformsPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-gutter-lg px-gutter-md pt-gutter-lg lg:px-gutter-lg">
      <PageHero
        kicker="🌍 WHERE TO PLAY"
        emoji="🚀"
        title="Where to play"
        lead="The collection is live in your browser right now — no download, no sign-up. Community and portal editions are rolling out next."
      />

      <section className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
        <article className="candy-card tint-pink flex flex-col gap-gutter-sm">
          <span className="card-emoji" aria-hidden="true">🌐</span>
          <span className="font-label text-label-sm text-primary">● LIVE NOW</span>
          <h2>Web browser</h2>
          <p>
            Play POW! FRUIT on this site on phone or desktop. Progress, stars
            and best scores save locally in your browser.
          </p>
          <a href={href("pow-fruit") + "#play-stage"} className="btn-primary mt-auto self-start">
            ▶ Play POW! FRUIT
          </a>
        </article>

        <article className="candy-card tint-cyan flex flex-col gap-gutter-sm">
          <span className="card-emoji" aria-hidden="true">👽</span>
          <span className="font-label text-label-sm text-secondary">● COMMUNITY LIVE</span>
          <h2>Reddit · r/pow_fruit_dev</h2>
          <p>
            The official community for high scores, bug reports, feedback and
            development updates. The in-feed Reddit edition is in review
            preparation — join now to follow the launch.
          </p>
          <a
            href={REDDIT_COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost mt-auto self-start"
          >
            Join r/pow_fruit_dev
          </a>
        </article>

        <article className="candy-card tint-violet flex flex-col gap-gutter-sm">
          <span className="card-emoji" aria-hidden="true">🌐</span>
          <span className="font-label text-label-sm text-secondary">● LIVE NOW</span>
          <h2>Playgama</h2>
          <p>
            Play POW! FRUIT on Playgama — the Bridge SDK edition that also
            powers Playgama's partner network. Same game, portal saves and ads
            handled by Playgama.
          </p>
          <a
            href={PLAYGAMA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-auto self-start"
          >
            ▶ Play on Playgama
          </a>
        </article>
      </section>

      <section aria-label="Portal editions in preparation">
        <h2 className="pb-gutter-sm text-center font-display text-headline-lg text-on-surface">
          Portal editions in preparation
        </h2>
        <p className="mx-auto max-w-2xl pb-gutter-md text-center font-body text-body-md text-on-surface-variant">
          Each POW! ARCADE game is built once and adapted per platform, so the
          same POW! FRUIT can launch on game portals with their own saves,
          leaderboards and ads. These editions are prepared but not live yet —
          we will link them here as each one launches.
        </p>
        <div className="candy-grid">
          {portals.map((p) => (
            <article key={p.name} className={`candy-card ${p.tint}`}>
              <span className="card-emoji" aria-hidden="true">{p.emoji}</span>
              <h3>{p.name}</h3>
              <p>{p.note}</p>
              <p className="pt-gutter-sm"><span className="badge-sticker bg-sky-cyan text-ink">SOON</span></p>
            </article>
          ))}
        </div>
      </section>

      <p className="text-center">
        <a className="btn-ghost" href={href("games")}>Browse the collection</a>{" "}
        <a className="btn-ghost" href={href("faq")}>Collection FAQ</a>
      </p>
    </div>
  );
}
