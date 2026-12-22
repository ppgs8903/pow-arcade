import type { ReactNode } from "react";

/** Candy banner header shared by sub-pages: kicker pill, big display H1,
 *  lead paragraph. Keeps one H1 per page, aligned with the page title. */
export function PageHero({
  kicker,
  emoji,
  title,
  lead,
  children,
}: {
  kicker: string;
  emoji?: string;
  title: ReactNode;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      {emoji && (
        <span className="hero-emoji" aria-hidden="true">
          {emoji}
        </span>
      )}
      <span className="kicker">{kicker}</span>
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      {children}
    </section>
  );
}

/** Real-render screenshot strip (home / FEVER / endless). */
export function ShotGallery({ base }: { base: (p: string) => string }) {
  const shots = [
    { src: "blog/pow-fruit-home.webp", cap: "Home — pick a level", alt: "POW! FRUIT home screen with round-faced cat boxer mascot, level select and endless mode button" },
    { src: "blog/pow-fruit-fever.webp", cap: "FEVER ×2 in action", alt: "POW! FRUIT FEVER mode gameplay, punching fruit circles with combo counter and cheering crowd" },
    { src: "blog/pow-fruit-endless.webp", cap: "Endless survival", alt: "POW! FRUIT endless mode gameplay with draining score gauge and fruit circles" },
  ];
  return (
    <div className="shot-gallery" aria-label="POW! FRUIT screenshots">
      {shots.map((s) => (
        <figure key={s.src}>
          <img src={base(s.src)} width={720} height={1280} loading="lazy" alt={s.alt} />
          <figcaption>{s.cap}</figcaption>
        </figure>
      ))}
    </div>
  );
}
