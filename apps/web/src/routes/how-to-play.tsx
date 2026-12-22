import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, canonical, href, pageMeta } from "../site";
import { PageHero } from "../components/PageHero";

const title = "How to Play POW! FRUIT — POW! ARCADE Mini Game Guide";
const description =
  "Learn every POW! FRUIT move: tap, mash, hold, swipe and drag fruit, dodge bombs, trigger FEVER double score and survive endless mode.";

export const Route = createFileRoute("/how-to-play")({
  head: () => ({
    meta: pageMeta(title, description, "/how-to-play"),
    links: [{ rel: "canonical", href: canonical("/how-to-play") }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd("How to play", "/how-to-play")) },
    ],
  }),
  component: HowToPlay,
});

const moves = [
  { emoji: "👊", name: "Tap", tint: "tint-pink", text: "Tap a fruit circle to punch it. Hitting late in the ring window scores a PERFECT." },
  { emoji: "🍍", name: "Mash", tint: "tint-gold", text: "Golden fruit needs two or three quick taps (rarely, one big fruit needs 7–11). Mash targets are evenly spaced and never appear two at a time." },
  { emoji: "✋", name: "Hold", tint: "tint-cyan", text: "Press and hold to charge the energy arc. Every hold has its own charge time, and progress decays slowly if you let go." },
  { emoji: "🍉", name: "Swipe", tint: "tint-violet", text: "Swipe through the circle in the direction of its arrow to slice the fruit." },
  { emoji: "⭐", name: "Drag", tint: "tint-gold", text: "Press a fruit and drag it into the star ring." },
  { emoji: "💣", name: "Bombs — do not tap", tint: "tint-pink", text: "Let bombs expire on their own for SAFE points. Tapping a bomb explodes it and breaks your combo." },
];

function HowToPlay() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-gutter-lg px-gutter-md pt-gutter-lg lg:px-gutter-lg">
      <PageHero
        kicker="🕹️ GUIDE"
        emoji="👊"
        title="How to play POW! FRUIT"
        lead="POW! FRUIT is the featured first game in the POW! ARCADE mini-game collection — a reflex arcade game you play in the browser. Fruit circles appear with shrinking rings — clear each circle with the move it asks for before its ring closes."
      />

      <section aria-label="The five moves">
        <h2 className="pb-gutter-md text-center font-display text-headline-lg text-on-surface">The five moves (+ one trap)</h2>
        <div className="candy-grid">
          {moves.map((m) => (
            <article key={m.name} className={`candy-card ${m.tint}`}>
              <span className="card-emoji" aria-hidden="true">{m.emoji}</span>
              <h3>{m.name}</h3>
              <p>{m.text}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="candy-grid">
        <article className="candy-card tint-gold">
          <span className="card-emoji" aria-hidden="true">🔥</span>
          <h2>Combos, FEVER and power-ups</h2>
          <p>
            Consecutive hits raise your combo and fill the FEVER meter; FEVER
            doubles your score for six seconds. From level 2, power-ups rotate
            every nine seconds: slow-mo, screen clear, double points (stacks
            with FEVER for 4×) and a shield that blocks one miss.
          </p>
        </article>
        <article className="candy-card tint-cyan">
          <span className="card-emoji" aria-hidden="true">♾️</span>
          <h2>Endless mode tips</h2>
          <p>
            In endless mode your score drains continuously and the run ends at
            zero. Prioritise quick taps over long holds, never gamble on bombs,
            and grab double-points before FEVER. Difficulty follows a time
            curve adjusted by your accuracy, so clean play is rewarded with a
            faster game.
          </p>
        </article>
      </div>

      <p className="text-center">
        <a className="btn-primary" href={href("/") + "#play-stage"}>▶ Play POW! FRUIT now</a>{" "}
        <a className="btn-ghost" href={href("games")}>More mini games</a>
      </p>
    </div>
  );
}
