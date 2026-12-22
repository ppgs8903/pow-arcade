import { createFileRoute } from "@tanstack/react-router";
import { canonical, faqItems, faqJsonLd, href } from "../site";

const title = "POW! ARCADE FAQ — Free Online Mini Games Collection Questions";
const description =
  "Answers about the POW! ARCADE mini games collection: which games are playable now, is it free, phone support, and how POW! FRUIT levels, endless mode, power-ups and saves work.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical("/faq") },
    ],
    links: [{ rel: "canonical", href: canonical("/faq") }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd) },
    ],
  }),
  component: Faq,
});

function Faq() {
  return (
    <main className="mx-auto w-full max-w-7xl px-gutter-md lg:px-gutter-lg">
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
    </main>
  );
}
