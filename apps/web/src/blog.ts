/** POW! ARCADE dev blog — prerendered articles (dev notes + monetization
 *  exploration). Images are real game renders from the app itself. */
export interface BlogSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}
export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string; // concise <title> (Google title-link guidance); H1 keeps full title
  description: string;
  date: string; // ISO
  tags: string[];
  minutes: number;
  image: { src: string; width: number; height: number; alt: string };
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "why-we-built-pow-arcade",
    title: "Why We Built POW! ARCADE: A Mini-Game Collection, Not Just One Game",
    seoTitle: "Why We Built POW! ARCADE | Dev Blog",
    description:
      "Why POW! ARCADE is a mini-game collection, not one game: 30-second sessions, dopamine through motion, algorithmic difficulty, real-render media.",
    date: "2026-12-22",
    tags: ["devlog", "game design", "mini games"],
    minutes: 6,
    image: {
      src: "blog/pow-fruit-home.webp",
      width: 720,
      height: 1280,
      alt: "POW! FRUIT home screen of the POW! ARCADE free online mini games collection, round-faced cat boxer mascot with pink headband",
    },
    sections: [
      {
        heading: "One game is a bet; a collection is a portfolio",
        paragraphs: [
          "POW! ARCADE started as a single fruit-punching game, but shipping one mini game means every platform review, every algorithm change and every player's taste is a single point of failure. A collection spreads that risk: POW! FRUIT is the featured first title, and rhythm, puzzle, runner and music-memory games are on the roadmap. Each title is small enough to finish, polish and port on its own, while the collection site, the community and the platform accounts compound across all of them.",
          "The format also matches how people actually play browser games. Sessions are about 30 seconds — a level, a commute stop, a coffee break. Nobody installs anything, nobody creates an account. The collection is the product; each game is a bite-size reason to come back tomorrow.",
        ],
      },
      {
        heading: "Dopamine means motion and candy color, not neon",
        paragraphs: [
          "Our first visual pass leaned on flashing backgrounds, rotating beams and lasers. It looked like light pollution and, worse, the effects covered the very circles players needed to hit. So we set a hard rule: dopamine comes from motion and candy color. Slow diagonal stripes, rising bubbles, a jumping crowd that gathers as your combo grows, fruit splitting in half, confetti, a mascot who dances harder in FEVER mode. Fixed candy colors, no flashing, nothing occluding the hit area.",
          "The mascot follows the same discipline. She is round-faced — cat ears, pink headband with a yellow medallion, cream face, dot eyes, pink cheeks — and that face is identical in the game, the screenshots, the video and the store covers. Every piece of promo media is rendered by the actual game engine, frame by frame, with a bot playing through the real input path. Hand-drawn approximations always drift off-model; real rendering cannot.",
        ],
      },
      {
        heading: "Difficulty is an algorithm, not a table of numbers",
        paragraphs: [
          "Hardcoded tuning breaks the moment a real player is better or worse than the designer. POW! FRUIT derives everything from one difficulty value between 0 and 1: a logistic time curve (gentle early, steepest around the middle, saturating late) combined with an accuracy rubber-band — play cleanly and the game speeds up, start missing and it eases off. Spawn interval, double-spawn chance, target lifetime, mechanic mix, mash frequency and endless-mode score drain all come out of that single value.",
          "Some rules stay human, though. Normal mash targets take two or three taps; at most one big 7–11 tap mash appears per run, and it may not appear at all. Mash targets are evenly scheduled, never random bursts, and never two at once. Endless mode fails when the constantly draining score reaches zero — a rule anyone understands in one sentence.",
        ],
      },
      {
        heading: "What we would tell another indie dev",
        paragraphs: [
          "Ship the smallest complete loop first: home, game, result, back button, saves. Get interaction happening within the first three seconds — no tutorial wall. Then spend your polish budget on feel: hit-stop, particles that never cover the target, music that layers up with the combo. And decide early whether you are building a game or a shelf of games, because the architecture, the website and the marketing all change with that answer.",
        ],
      },
    ],
  },
  {
    slug: "how-html5-mini-games-make-money",
    title: "How HTML5 Mini Games Make Money: Portals, Ads and Non-Exclusive Distribution",
    seoTitle: "How HTML5 Mini Games Make Money | POW! ARCADE",
    description:
      "How HTML5 mini games earn on CrazyGames, Poki, Playgama, GamePix, GameMonetize, Reddit and YouTube: revenue shares, ads and non-exclusive distribution.",
    date: "2026-12-22",
    tags: ["monetization", "html5 games", "distribution"],
    minutes: 8,
    image: {
      src: "blog/pow-fruit-cover.webp",
      width: 1200,
      height: 675,
      alt: "POW! FRUIT portal cover art for HTML5 game distribution on CrazyGames and other browser game portals",
    },
    sections: [
      {
        heading: "The honest starting point",
        paragraphs: [
          "This is a plan, not a promise. POW! ARCADE is at the submission stage: builds and SDK integrations are prepared for eight platforms, but portal revenue only exists after review, launch and real traffic. What follows is the map we are using to decide where to spend submission effort, with the revenue-share figures the platforms themselves publish. No income is guaranteed; most mini games earn little, and the ones that earn do so through distribution breadth and retention, not a single jackpot placement.",
        ],
      },
      {
        heading: "The portal landscape, platform by platform",
        paragraphs: [
          "Browser game portals differ in three ways that matter: revenue share, review strictness, and how much traffic they can actually send. Curated portals send the most traffic but reject most submissions; open distribution networks accept more games and syndicate them to hundreds of smaller sites.",
        ],
        list: [
          "CrazyGames — large Europe/US audience, ad revenue share, staged launch: a limited Basic Launch first, then a Full Launch requiring the complete SDK (gameplay events, cloud saves, mute sync). Covers in three sizes plus preview videos are part of the submission.",
          "Poki — one of the biggest web-game audiences, but partnership is curated: you apply, terms are negotiated, and their SDK event order (loading finished, gameplay start/stop, commercial breaks) is checked with an inspector tool.",
          "Playgama — one Bridge SDK distributing to 20+ platforms (including Yandex, MSN, Telegram and others), with a published developer share of 70–90% on a tiered scale and payouts via PayPal, Wise, crypto or bank transfer. Interstitial ads are mandatory.",
          "GamePix — non-exclusive HTML5 distribution to hundreds of partner sites; the published developer share is 50% of net revenue. A good fit for indie catalogs because exclusivity is not required.",
          "GameMonetize — syndication network with a published 45% ad revenue share, PayPal or USDT payouts and a $30 minimum threshold. Integration is a lightweight SDK with pause/resume hooks.",
          "Reddit (Devvit) — games live inside posts in your own subreddit (ours is r/pow_fruit_dev). Monetization is indirect today: community, feedback and a launch audience you control.",
          "YouTube Playables — games inside YouTube with cloud saves and ads, but access is application-gated; we have the adapter ready and have not applied yet.",
        ],
      },
      {
        heading: "Ad placement is a design decision, not an afterthought",
        paragraphs: [
          "Every portal monetizes through interstitial ads (shown at natural breaks) and rewarded ads (opt-in, in exchange for something). The design rules we follow: never interrupt active play; show interstitials on the results screen or before the next level, skip the very first run so new players learn the game ad-free, and enforce a minimum gap (ours is 75 seconds) on top of each portal's own frequency cap. Rewarded ads must grant something real — in POW! FRUIT, a shield for the next level — and the reward is only granted when the SDK reports the ad was actually watched to completion.",
          "Audio and input must pause during ads, and the game must respect the portal's mute setting. These sound like details; in review they are pass/fail criteria, because an ad playing over game music is the fastest way to get rejected or uninstalled.",
        ],
      },
      {
        heading: "Why non-exclusive, and why keep your own site",
        paragraphs: [
          "Exclusivity trades reach for a possibly better share on one platform. For a collection of small games, breadth wins: the same build, adapted per platform, can earn a little in many places, and a rejection in one portal does not block the rest. That is why the architecture matters — one codebase, a platform adapter per portal, per-platform builds that contain only that portal's SDK.",
          "The owned website is the other half of the strategy. Portal traffic is rented; search traffic is owned. A fast prerendered site with real long-tail content (how-to-play guides, level breakdowns, dev blog posts like this one), structured data and an llms.txt for AI search engines costs almost nothing to run on GitHub Pages and keeps working between portal launches. Later, if a game proves retention, in-game purchases such as cosmetic skins become an option on portals that support them — but ads plus distribution come first, and skins only make sense once players care about the character.",
        ],
      },
    ],
  },
  {
    slug: "one-codebase-eight-platforms",
    title: "One Codebase, Eight Platforms: TanStack Start, React, Canvas and a Platform Adapter",
    seoTitle: "One Codebase, Eight Platforms | POW! ARCADE",
    description:
      "How one POW! FRUIT codebase ships to web, Reddit, YouTube and five game portals with a shared PlatformAdapter and per-platform env isolation.",
    date: "2026-12-22",
    tags: ["tech", "tanstack", "platform adapter"],
    minutes: 6,
    image: {
      src: "blog/pow-fruit-fever.webp",
      width: 720,
      height: 1280,
      alt: "POW! FRUIT FEVER mode gameplay rendered by the real game engine, combo counter and cheering crowd in a browser mini game",
    },
    sections: [
      {
        heading: "The problem: every platform wants a different game",
        paragraphs: [
          "Each distribution platform has its own SDK, save system, ad API, lifecycle events and rules. Reddit games run in Devvit posts with a server and Redis saves. YouTube Playables wants first-frame and game-ready signals plus cloud saves. CrazyGames checks gameplay start/stop events and its own data module. Poki measures loading-to-play conversion. Playgama forbids plain localStorage. Forking the game eight times would guarantee eight diverging bugs.",
        ],
      },
      {
        heading: "The adapter pattern",
        paragraphs: [
          "Instead, game logic only talks to one PlatformAdapter interface: init, language, save, submit score, log event, show interstitial, show rewarded, gameplay start/stop, pause and audio hooks. Each platform gets one adapter file implementing that interface against its SDK. The build selects the adapter from an environment variable and dynamically imports only that one, so a CrazyGames build contains no Poki code and the web build contains no portal SDK at all. Per-platform env files keep keys isolated the same way — and since client env values ship to the browser, real secrets never go in them.",
          "Lifecycle wiring is generic too: level start reports gameplay start, pause and results report gameplay stop, the results screen is the interstitial break, and the rewarded shield button only appears on platforms that support rewarded ads. Adding a ninth platform means one new adapter, one env file and one build script — the game itself does not change.",
        ],
      },
      {
        heading: "Rendering and the collection site",
        paragraphs: [
          "The game renders on Canvas with a fixed logical portrait size, synthesized Web Audio music (no audio files to load), and React for screens and HUD. That keeps each portal package around 300KB — far under portal size limits — and lets the same renderer produce screenshots, covers and the promo video headlessly, so marketing media is always the real game.",
          "The collection site is TanStack Start prerendered to static HTML for GitHub Pages: every route (home, games, game detail, how-to-play, FAQ, platforms, blog) is a real page with its own title, description, canonical URL and structured data, which is what search engines and AI answer engines can actually index. The featured game embeds in-page through a lazily loaded iframe of the standalone game build, so the landing page stays fast and the game remains independently deployable.",
        ],
      },
      {
        heading: "Verification is part of the architecture",
        paragraphs: [
          "Every build is checked the same way: typecheck, all platform builds, and a grep proving each package contains only its own SDK strings. Adapters are smoke-tested against mock SDKs to verify call order — init before save load, mute during ads, reward only on completion. Portal QA still needs real accounts, but by submission time the only unknowns left are the portals themselves.",
        ],
      },
    ],
  },
  {
    slug: "pow-fruit-levels-and-endless-guide",
    title: "POW! FRUIT Guide: Six Levels, Five Moves and Endless Survival Tips",
    seoTitle: "POW! FRUIT Guide: Levels & Endless Tips",
    description:
      "POW! FRUIT guide: all six levels and five moves explained, plus bomb rules, FEVER combos and endless mode survival strategy.",
    date: "2026-12-22",
    tags: ["guide", "pow-fruit", "how to play"],
    minutes: 5,
    image: {
      src: "blog/pow-fruit-endless.webp",
      width: 720,
      height: 1280,
      alt: "POW! FRUIT endless survival mode gameplay, draining score gauge and fruit circles in the free browser arcade game",
    },
    sections: [
      {
        heading: "The five moves",
        paragraphs: [
          "Fruit circles appear at six positions with shrinking timer rings. A plain circle wants a tap. Golden fruit wants a mash — two or three quick taps, evenly spaced, never two mash targets at once. A charging arc wants a hold, and every hold has its own duration. An arrow wants a swipe in its direction. A star ring wants you to drag the fruit into it. Bombs want nothing: let them expire for SAFE points, because tapping one explodes it and breaks your combo.",
        ],
      },
      {
        heading: "Level by level",
        paragraphs: ["Each level runs about 30 seconds and mixes the moves differently:"],
        list: [
          "Circle Pop (128 BPM) — pure tap circles; learn to hit late in the ring window for PERFECT judgments.",
          "Mash Madness (134 BPM) — scheduled golden mash targets join the taps; pace your taps instead of panic-mashing.",
          "Hold & Drag (132 BPM) — charge holds and star-ring drags; start holds early, they decay if you let go.",
          "Swipe Slice (138 BPM) — directional swipes; swipe through the circle, not at it.",
          "Bomb Party (142 BPM) — everything mixed with bombs; the skill is knowing what not to touch.",
          "Dopamine Finale (148 BPM) — the densest mix; power-ups and FEVER timing decide the score.",
        ],
      },
      {
        heading: "FEVER, power-ups and score",
        paragraphs: [
          "Consecutive hits build combo and fill the FEVER meter; FEVER doubles score for six seconds. From level 2, power-ups rotate in: slow-mo, screen clear, double points (which stacks with FEVER for 4×) and a shield that blocks one miss. The highest scores come from entering FEVER with a screen full of targets, not from playing faster — accuracy feeds the difficulty algorithm, so clean play literally makes the game offer you more points.",
        ],
      },
      {
        heading: "Endless survival",
        paragraphs: [
          "Endless mode starts at 5000 points and drains constantly; at zero the run ends. Prioritise quick taps over long holds, never gamble on bombs, and grab double-points before triggering FEVER. Because difficulty eases when your accuracy drops, a short calm stretch is a legitimate recovery strategy — survive first, score second. Share your best endless score in r/pow_fruit_dev.",
        ],
      },
    ],
  },
];

export const blogPostBySlug = (slug: string) =>
  blogPosts.find((p) => p.slug === slug);
