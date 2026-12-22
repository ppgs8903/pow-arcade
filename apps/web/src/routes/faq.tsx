import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, canonical, faqItems, faqJsonLd, href, pageMeta } from "../site";
import { PageHero } from "../components/PageHero";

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
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-gutter-lg px-gutter-md pt-gutter-lg lg:px-gutter-lg">
      <PageHero
        kicker="❓ FAQ"
        emoji="💬"
        title="POW! ARCADE frequently asked questions"
        lead="Free? Phone-friendly? Which games are live? Everything about the collection, POW! FRUIT levels, endless mode, power-ups and saves."
      />
      <section className="flex flex-col gap-gutter-md" aria-label="Questions and answers">
        {faqItems.map((f, i) => (
          <details key={f.q} className="faq-item" open={i === 0}>
            <summary>{f.q}</summary>
            <div className="faq-a"><p>{f.a}</p></div>
          </details>
        ))}
      </section>
      <p className="text-center font-body text-body-lg">
        <a className="btn-primary" href={href("/") + "#play-stage"}>▶ Play POW! FRUIT</a>{" "}
        <a className="btn-ghost" href={href("games")}>Browse the collection</a>
      </p>
    </div>
  );
}
