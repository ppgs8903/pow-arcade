import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/PageHero";
import { breadcrumbJsonLd, canonical, href, pageMeta } from "../site";

const title = "Privacy Policy | POW! ARCADE";
const description =
  "POW! ARCADE privacy policy: no accounts, saves stay in your browser, what third-party platforms may collect, and how to contact us.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: pageMeta(title, description, "/privacy"),
    links: [{ rel: "canonical", href: canonical("/privacy") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd("Privacy Policy", "/privacy")),
      },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-gutter-lg px-gutter-md pt-gutter-lg lg:px-gutter-lg">
      <PageHero
        kicker="🔒 PRIVACY"
        title="Privacy Policy"
        lead="Short version: POW! ARCADE has no accounts and does not collect your personal data on this website. Your game saves stay in your own browser."
      />
      <section className="site-prose comic-shadow rounded-xl border-2 border-ink bg-surface-lowest px-gutter-lg py-gutter-md lg:px-gutter-xl">
        <p><em>Last updated: 22 December 2026.</em></p>
        <h2>What this website collects</h2>
        <p>
          POW! ARCADE is a static website of free browser mini games. We do
          not run user accounts, sign-ups, newsletters or comment systems on
          this site, and we do not ask for your name, email address or any
          other personal information to play.
        </p>
        <h2>Game saves stay on your device</h2>
        <p>
          Progress, stars, best scores and settings (such as language and
          sound) are stored locally in your browser using local storage.
          This data never leaves your device, is not sent to us, and you can
          delete it at any time by clearing your browser site data.
        </p>
        <h2>Hosting and fonts</h2>
        <p>
          This site is hosted on GitHub Pages. Like most web hosts, GitHub
          may process technical request data (such as IP address and browser
          type) to serve pages and keep the service secure, under GitHub's
          own privacy policy. Display fonts are loaded from Google Fonts,
          which may receive your IP address when your browser fetches them.
        </p>
        <h2>Third-party platforms and links</h2>
        <p>
          Our games may also be offered on third-party platforms (for
          example Reddit and game portals). When you play there, that
          platform's privacy policy applies, and features such as cloud
          saves, leaderboards or ads are provided by that platform. This
          site also links to external sites such as our Reddit community
          and friend sites; we are not responsible for their privacy
          practices.
        </p>
        <h2>Children</h2>
        <p>
          POW! ARCADE games are family-friendly arcade games. Because we do
          not collect personal data on this website, we do not knowingly
          collect data from children.
        </p>
        <h2>Changes and contact</h2>
        <p>
          If this policy changes, the updated version will be posted on this
          page with a new date. Questions about privacy? Use the{" "}
          <strong>Contact us</strong> link in the footer — it opens your
          mail app with a message ready to send. See also our{" "}
          <a href={href("terms")}>Terms of Use</a>.
        </p>
      </section>
    </div>
  );
}
