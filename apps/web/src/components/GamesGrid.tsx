import { collectionGames, gamePageHref } from "../site";

/** Collection catalogue grid. Playable games link to the play section;
 *  roadmap slots are clearly marked coming soon and are not links. */
export function GamesGrid({ playHref = "#play" }: { playHref?: string }) {
  return (
    <ul className="games-grid">
      {collectionGames.map((g) => (
        <li
          key={g.slug}
          className={
            g.status === "playable" ? "game-card featured" : "game-card soon"
          }
        >
          <p className="game-card-genre">{g.genre}</p>
          <h3>{g.name}</h3>
          <p>{g.blurb}</p>
          {g.status === "playable" ? (
            <>
              <a className="play-cta" href={playHref}>
                ▶ Play free now
              </a>{" "}
              <a className="ghost-cta" href={gamePageHref}>
                Full-page game ↗
              </a>
            </>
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
