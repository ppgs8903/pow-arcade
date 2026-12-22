import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/PageHero";
import { breadcrumbJsonLd, canonical, href, pageMeta } from "../site";

const title = "Terms of Use | POW! ARCADE";
const description =
  "POW! ARCADE terms of use: free browser mini games, all rights reserved, fair play, third-party platforms and contact information.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: pageMeta(title, description, "/terms"),
    links: [{ rel: "canonical", href: canonical("/terms") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd("Terms of Use", "/terms")),
      },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-gutter-lg px-gutter-md pt-gutter-lg lg:px-gutter-lg">
      <PageHero
        kicker="📜 TERMS"
        title="Terms of Use"
        lead="POW! ARCADE mini games are free to play in your browser. Play fair, have fun — the games and artwork themselves stay ours."
      />
      <section className="site-prose comic-shadow rounded-xl border-2 border-ink bg-surface-lowest px-gutter-lg py-gutter-md lg:px-gutter-xl">
        <p><em>Last updated: 22 December 2026.</em></p>
        <h2>Playing the games</h2>
        <p>
          POW! ARCADE is a collection of free mini games that run in your
          web browser. No download, account or payment is required on this
          website. By playing, you agree to these terms. If you do not
          agree, please do not use the site.
        </p>
        <h2>All rights reserved</h2>
        <p>
          The games, characters, artwork, music, names and other content on
          this site are © 2026 POW! ARCADE, all rights reserved. You may
          play the games and share links to this site, but you may not copy,
          redistribute, resell, re-host or create derivative works from the
          games or their assets without prior written permission.
        </p>
        <h2>Fair play</h2>
        <p>
          Please do not cheat, exploit bugs to falsify scores, or interfere
          with the site or other players. Scores saved locally or submitted
          to platform leaderboards may be removed if they are clearly not
          achieved through normal play.
        </p>
        <h2>Third-party platforms</h2>
        <p>
          Editions of our games on third-party platforms (for example
          Reddit and game portals) are also subject to those platforms'
          terms, including their rules on accounts, ads and virtual items.
          External links from this site, including friend sites, lead to
          services we do not operate.
        </p>
        <h2>No warranty</h2>
        <p>
          The games are provided "as is", without warranties of any kind. We
          do our best to keep them working, but we do not guarantee
          uninterrupted availability, and local saves may be lost if you
          clear your browser data. To the extent permitted by law, we are
          not liable for damages arising from use of the site.
        </p>
        <h2>Changes and contact</h2>
        <p>
          We may update these terms; the current version always lives on
          this page. Questions? Use the <strong>Contact us</strong> link in
          the footer — it opens your mail app with a message ready to send.
          See also our <a href={href("privacy")}>Privacy Policy</a>.
        </p>
      </section>
    </div>
  );
}
