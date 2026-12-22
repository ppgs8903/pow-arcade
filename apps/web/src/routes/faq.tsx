import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, canonical, faqItems, faqJsonLd, href, pageMeta } from "../site";

const title = "POW! ARCADE FAQ — Free Mini Games, Answered";
const description =
  "Which POW! ARCADE games are playable, is it free, does it work on phones? Answers on POW! FRUIT levels, endless mode, power-ups and saves.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: pageMeta(title, description, "/faq"),
    links: [{ rel: "canonical", href: canonical("/faq") }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd("FAQ", "/faq")) },
    ],
  }),
  component: Faq,
});

function Faq() {
  return (
    <div className="mx-auto w-full max-w-7xl px-gutter-md lg:px-gutter-lg">
      <section className="site-prose comic-shadow rounded-xl border-2 border-ink bg-surface-lowest px-gutter-lg py-gutter-md lg:px-gutter-xl">
        <h1>POW! ARCADE frequently asked questions</h1>
        {faqItems.map((f) => (
          <article key={f.q}>
            <h2>{f.q}</h2>
            <p>{f.a}</p>
          </article>
        ))}
        <p>
          <a href={href("/")}>Play the featured game</a> · <a href={href("games")}>Browse the collection</a>
        </p>
      </section>
    </div>
  );
}
