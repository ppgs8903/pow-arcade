# POW! FRUIT — Reddit Devvit app

POW! FRUIT is a fast, portrait-first arcade game built for Reddit posts. A
compact splash card appears in the feed; pressing **PLAY** opens the game in
expanded mode.

**Dedicated subreddit: r/pow_fruit_dev** — the game's home community for
playtest posts, announcements, feedback and bug reports. The app is
installed and played there; players post scores and feedback in that
community.

## What the game does

Fruit circles pop up with shrinking timer rings. Each circle asks for one
gesture — tap, mash (rapid taps), hold, swipe along an arrow, or drag into a
star ring. Bombs are the trap: leave them alone and they expire safely for
points; tap one and the combo breaks. Chaining hits fills the FEVER meter for
double score and rotates in power-ups (slow-mo, screen clear, double points,
shield). There are six ~30-second levels and an endless survival mode whose
score drains to zero.

All art, animation, music and sound effects are generated in code (canvas
rendering and Web Audio); the app ships no third-party assets.

## Controls

- Touch / pointer only: tap, rapid-tap, press-and-hold, swipe, drag.
- Keyboard on desktop: Space / Enter start, P pause (Esc is not used).
- Portrait 360×640 stage, scales to any phone or desktop webview.

## How it is built (Devvit Web)

- **Client** (`src/client/`): React 19 + Vite canvas game. The `splash`
  entrypoint is the feed preview card and calls `requestExpandedMode` to open
  the `game` entrypoint. All game logic lives in the client; the client makes
  no external network requests — only same-origin `/api/*` calls.
- **Server** (`src/server/`): Hono routes in `pow-fruit-routes.ts`:
  - `GET  /api/init` — load the player's save (Redis)
  - `POST /api/save` — store the save JSON (size-capped, JSON-validated)
  - `POST /api/score` — update the player's best score on the leaderboard
  - `POST /api/event` — log simple gameplay events to the server log
- **Configuration** (`devvit.json`): `permissions.redis = true`; standard
  React template entrypoints (`splash`, `game`).

## Data and permissions

- Only permission requested: **Redis** (game saves and best-score leaderboard).
- Stored data: the player's game progress JSON (levels, stars, best scores,
  settings) and their best score, both keyed by Reddit user id. Logged-out
  users are not given a shared save.
- No external services, no third-party analytics, no ads, no payments, no
  external links, no user-generated content, no collection of personal data
  beyond the Reddit user id already provided by Devvit.
- `localStorage` is used only for the language preference (and as a fallback
  when running the game outside Devvit during local development); progress
  and scores persist in Redis.

## Languages

English (default) and Simplified Chinese, switchable in the in-game settings
drawer.

## Testing

1. `npm run dev` creates a private playtest post in a test subreddit;
   release/playtest posts for players go to the dedicated subreddit
   **r/pow_fruit_dev**, where the app is installed.
2. Open the post → PLAY → verify start, tap/mash/hold/swipe/drag, pause,
   result screen, sound, and that progress survives a page reload.
3. Test on both mobile and desktop viewports.

## Publishing

`npx devvit publish` submits the app for review (upload alone only creates a
private version). The app runs in its dedicated subreddit, **r/pow_fruit_dev**:
install it there from the app's page / subreddit mod tools, then create a
post from the app so players can press PLAY in the feed. No external
promotion links are included in the app.
