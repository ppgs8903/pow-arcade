import { createFileRoute } from "@tanstack/react-router";
import { canonical, href } from "../site";

const title = "How to Play POW! FRUIT — POW! ARCADE Mini Game Guide";
const description =
  "Learn every move in POW! FRUIT, the featured game of the POW! ARCADE mini games collection: tap circles, mash golden fruit, hold to charge, swipe arrows, drag to the star, dodge bombs, trigger FEVER and survive endless mode.";

export const Route = createFileRoute("/how-to-play")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical("/how-to-play") },
    ],
    links: [{ rel: "canonical", href: canonical("/how-to-play") }],
  }),
  component: HowToPlay,
});

function HowToPlay() {
  return (
    <main className="mx-auto w-full max-w-7xl px-gutter-md lg:px-gutter-lg">
      <section className="site-prose comic-shadow rounded-xl border-2 border-ink bg-surface-lowest px-gutter-lg py-gutter-md lg:px-gutter-xl">
        <h1>How to play POW! FRUIT</h1>
        <p className="text-center text-body-lg">
          POW! FRUIT is the featured first game in the POW! ARCADE mini-game
          collection — a reflex arcade game you play in the browser. Fruit
          circles appear with shrinking rings — clear each circle with the move
          it asks for before its ring closes.
        </p>
        <section>
          <h2>The five moves</h2>
          <h3>Tap</h3>
          <p>Tap a fruit circle to punch it. Hitting late in the ring window scores a PERFECT.</p>
          <h3>Mash</h3>
          <p>Golden fruit needs two or three quick taps (rarely, one big fruit needs 7–11). Mash targets are evenly spaced and never appear two at a time.</p>
          <h3>Hold</h3>
          <p>Press and hold to charge the energy arc. Every hold has its own charge time, and progress decays slowly if you let go.</p>
          <h3>Swipe</h3>
          <p>Swipe through the circle in the direction of its arrow to slice the fruit.</p>
          <h3>Drag</h3>
          <p>Press a fruit and drag it into the star ring.</p>
          <h3>Bombs — do not tap</h3>
          <p>Let bombs expire on their own for SAFE points. Tapping a bomb explodes it and breaks your combo.</p>
        </section>
        <section>
          <h2>Combos, FEVER and power-ups</h2>
          <p>
            Consecutive hits raise your combo and fill the FEVER meter; FEVER
            doubles your score for six seconds. From level 2, power-ups rotate
            every nine seconds: slow-mo, screen clear, double points (stacks
            with FEVER for 4×) and a shield that blocks one miss.
          </p>
        </section>
        <section>
          <h2>Endless mode tips</h2>
          <p>
            In endless mode your score drains continuously and the run ends at
            zero. Prioritise quick taps over long holds, never gamble on bombs,
            and grab double-points before FEVER. Difficulty follows a time
            curve adjusted by your accuracy, so clean play is rewarded with a
            faster game.
          </p>
          <p><a href={href("/") + "#play-stage"}>Play POW! FRUIT now</a> · <a href={href("games")}>More mini games in the collection</a></p>
        </section>
      </section>
    </main>
  );
}
