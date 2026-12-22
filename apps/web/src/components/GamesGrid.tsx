import { collectionGames, gamePageHref } from "../site";

/** Collection catalogue grid. Playable games link to the play section;
 *  roadmap slots are clearly marked coming soon and are not links. */
export function GamesGrid({ playHref = "#play" }: { playHref?: string }) {
  return (
    <ul className="my-4 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-[repeat(auto-fit,minmax(210px,1fr))]">
      {collectionGames.map((g) => (
        <li
          key={g.slug}
          className={
            g.status === "playable"
              ? "game-card game-card-featured"
              : "game-card game-card-soon"
          }
        >
          <p className="m-0 text-xs font-black uppercase tracking-[1.2px] text-pow-purple">
            {g.genre}
          </p>
          <h3 className="mb-2 mt-1 text-[22px] font-bold">{g.name}</h3>
          <p>{g.blurb}</p>
          {g.status === "playable" ? (
            <div className="flex flex-wrap items-center gap-2">
              <a className="cta-play" href={playHref}>
                ▶ Play free now
              </a>
              <a className="cta-ghost" href={gamePageHref}>
                Full-page game ↗
              </a>
            </div>
          ) : (
            <span className="soon-badge" aria-label={`${g.name} coming soon`}>
              Coming soon
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
