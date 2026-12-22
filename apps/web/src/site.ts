/** Site-wide SEO/GEO facts for POW! ARCADE, a mini-game collection.
 *  VITE_SITE_URL is the public origin+path of the deployed site (GitHub
 *  Pages project URL); canonical, Open Graph, sitemap and structured data
 *  are derived from it. POW! FRUIT is game #1 in the collection. */
export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) ||
  "https://ppgs8903.github.io/pow-arcade"
).replace(/\/$/, "");

/** Deployed base path (e.g. "/pow-arcade/" on GitHub Pages project sites,
 *  "/" on a custom domain). Vite sets BASE_URL from `base`. */
export const BASE_URL = (import.meta.env.BASE_URL || "/").replace(/\/?$/, "/");

/** Root-relative URL inside the deployed site, safe from sub-pages
 *  (e.g. href("games") -> "/pow-arcade/games", not "/pow-arcade/games/games"). */
export const href = (path: string) =>
  path === "/" ? BASE_URL : BASE_URL + path.replace(/^\//, "");

/** Standalone game page (games/pow-fruit/dist copied here by the deploy workflow). */
export const gamePageHref = href("games/pow-fruit/");

export const SITE_NAME = "POW! ARCADE";
export const SITE_TAGLINE = "A free mini-game collection for your browser";
export const SITE_TITLE =
  "POW! ARCADE — Free Mini Games to Play in Your Browser";
export const SITE_DESCRIPTION =
  "Play free mini games in your browser, no download or sign-up. POW! FRUIT is live now: punch fruit, dodge bombs and chase FEVER combos.";

/** Canonical URL; prerendered routes are directories, so non-root paths
 *  carry a trailing slash to match the served URL (no redirect hop). */
export const canonical = (path: string) =>
  SITE_URL + (path === "/" ? "/" : path.replace(/\/?$/, "/"));

export const REDDIT_COMMUNITY_URL = "https://www.reddit.com/r/pow_fruit_dev/";
export const PLAYGAMA_URL = "https://playgama.ai/play/2fticbv7m36ly5";

/** ---- Site chrome config: the single source for Header/Footer ----
 *  Header.tsx / Footer.tsx are the only top-bar/bottom-bar components and
 *  render once in the root layout (__root.tsx); pages never repeat that
 *  markup. Edit menu items, legal links and friend links here only. */
export interface ChromeLink { label: string; path: string }
export const NAV_LINKS: ChromeLink[] = [
  { label: "How to Play", path: "how-to-play" },
  { label: "Platforms", path: "platforms" },
  { label: "FAQ", path: "faq" },
  { label: "Blog", path: "blog" },
];
export const FOOTER_GAME_LINKS: ChromeLink[] = [
  { label: "All mini games", path: "games" },
  { label: "POW! FRUIT 🔥 NEW", path: "pow-fruit" },
  { label: "How to play", path: "how-to-play" },
  { label: "Where to play", path: "platforms" },
  { label: "Dev blog", path: "blog" },
  { label: "FAQ", path: "faq" },
];
export const LEGAL_LINKS: ChromeLink[] = [
  { label: "Privacy Policy", path: "privacy" },
  { label: "Terms of Use", path: "terms" },
];
export const FRIEND_LINKS = [
  { label: "MeowStash 🐱", url: "https://meowstash.online/" },
];
/** Contact address in parts — assembled in JS on click/mount so the plain
 *  address never appears in page text or prerendered HTML. */
export const CONTACT_EMAIL_PARTS = ["cypher8903", "protonmail.com"];
export const CONTACT_SUBJECT = "POW! ARCADE feedback";
export const CONTACT_BODY =
  "Hi POW! ARCADE team,\n\nGame / page:\nWhat happened:\nDevice & browser:\n\nThanks!";

/** Per-route social meta so sub-pages don't inherit the home title/desc. */
export const pageMeta = (title: string, description: string, path: string) => [
  { title },
  { name: "description", content: description },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:url", content: canonical(path) },
  { name: "twitter:title", content: title },
  { name: "twitter:description", content: description },
];

export const breadcrumbJsonLd = (name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: SITE_NAME, item: canonical("/") },
    { "@type": "ListItem", position: 2, name, item: canonical(path) },
  ],
});

export interface CollectionGame {
  slug: string;
  name: string;
  genre: string;
  status: "playable" | "coming-soon";
  blurb: string;
}

/** The collection catalogue. Only POW! FRUIT is playable today; the rest
 *  are roadmap slots and must stay clearly marked "coming soon". */
export const collectionGames: CollectionGame[] = [
  {
    slug: "pow-fruit",
    name: "POW! FRUIT",
    genre: "Reflex · Rhythm arcade",
    status: "playable",
    blurb:
      "The featured first game: punch fruit circles before their rings close. Tap, mash, hold, swipe and drag through six 30-second levels plus endless survival — and never tap the bomb.",
  },
  {
    slug: "beat-bakery",
    name: "Beat Bakery",
    genre: "Rhythm timing",
    status: "coming-soon",
    blurb:
      "A one-button rhythm mini game: stack cakes exactly on the beat as the tempo climbs.",
  },
  {
    slug: "bubble-pop-panic",
    name: "Bubble Pop Panic",
    genre: "Match & pop puzzle",
    status: "coming-soon",
    blurb:
      "A fast bubble-popping puzzle mini game: chain colors, trigger combos, beat the rising tide.",
  },
  {
    slug: "star-dash",
    name: "Star Dash",
    genre: "Endless runner",
    status: "coming-soon",
    blurb:
      "A one-thumb endless runner mini game: dodge, dash and grab stars in 60-second runs.",
  },
  {
    slug: "memory-melody",
    name: "Memory Melody",
    genre: "Music memory",
    status: "coming-soon",
    blurb:
      "A listen-and-repeat music memory mini game: echo the melody, one note longer every round.",
  },
];

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "砰砰街机小游戏集合",
  url: canonical("/"),
  description: SITE_DESCRIPTION,
  inLanguage: ["en", "zh-CN"],
  sameAs: [REDDIT_COMMUNITY_URL, PLAYGAMA_URL, "https://github.com/ppgs8903/pow-arcade"],
};

export const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "POW! ARCADE — free online mini games collection",
  url: canonical("/games"),
  description: SITE_DESCRIPTION,
  isPartOf: { "@type": "WebSite", name: SITE_NAME, url: canonical("/") },
  mainEntity: {
    "@type": "ItemList",
    name: "POW! ARCADE mini games",
    numberOfItems: collectionGames.length,
    itemListElement: collectionGames.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: g.name,
      description:
        g.status === "playable"
          ? `${g.blurb} Playable now in the browser, free, no download.`
          : `${g.blurb} Coming soon to the POW! ARCADE collection.`,
      ...(g.status === "playable" ? { url: canonical("/") } : {}),
    })),
  },
};

export const gameJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: "POW! FRUIT",
  alternateName: "砰砰果拳",
  url: canonical("/pow-fruit"),
  image: canonical("/og-image.png"),
  screenshot: canonical("/screenshot-gameplay.png"),
  description:
    "POW! FRUIT is the featured first game in the POW! ARCADE mini-game collection: a free browser arcade game with no download where you tap, mash, hold, swipe and drag to punch fruit circles, dodge bombs, build combos and survive endless mode.",
  genre: ["Arcade", "Rhythm", "Reflex"],
  gamePlatform: ["Web browser", "Mobile web"],
  applicationCategory: "Game",
  operatingSystem: "Any (web browser)",
  inLanguage: ["en", "zh-CN"],
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  playMode: "SinglePlayer",
  numberOfPlayers: { "@type": "QuantitativeValue", value: 1 },
  isPartOf: { "@type": "WebSite", name: SITE_NAME, url: canonical("/") },
};

export const videoJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "POW! FRUIT gameplay video — punch the fruit, chase FEVER",
  description:
    "18 seconds of real POW! FRUIT gameplay recorded from the game: tap, mash, hold, swipe and drag fruit circles, dodge bombs, trigger FEVER x2 and build combos across six levels plus endless mode. Free in your browser, no download.",
  thumbnailUrl: `${SITE_URL}/video/pow-fruit-poster.webp`,
  uploadDate: "2026-12-22",
  duration: "PT18S",
  contentUrl: `${SITE_URL}/video/pow-fruit-promo.mp4`,
  embedUrl: canonical("/pow-fruit"),
  inLanguage: "en",
  isFamilyFriendly: true,
};

export const faqItems = [
  {
    q: "What is POW! ARCADE?",
    a: "POW! ARCADE is a free online mini-game collection: bite-size browser arcade games you play instantly with no download, no install and no sign-up. POW! FRUIT, a fruit-punching reflex game, is the featured first title, and more mini games (rhythm, puzzle, runner and music memory) are coming soon.",
  },
  {
    q: "Are the mini games free to play?",
    a: "Yes. Every game in the POW! ARCADE collection is free and runs entirely in your web browser on phone or desktop. Open the page, pick a game and play — progress and best scores are saved locally in your browser.",
  },
  {
    q: "Which games can I play right now?",
    a: "POW! FRUIT is playable now: tap, mash, hold, swipe and drag fruit circles before their timer rings close, dodge bombs, build combos to trigger FEVER double score, clear six 30-second levels or survive endless mode. Beat Bakery, Bubble Pop Panic, Star Dash and Memory Melody are on the roadmap and marked coming soon until they launch.",
  },
  {
    q: "How do you play POW! FRUIT?",
    a: "Fruit circles pop up on screen with shrinking timer rings. Tap them to punch, mash the golden fruit, hold to charge, swipe along the arrow, and drag fruit into the star ring. Do not tap the bombs — letting a bomb expire safely earns points, tapping one breaks your combo.",
  },
  {
    q: "What is endless mode in POW! FRUIT?",
    a: "Endless mode is a survival mode where your score constantly drains and reaching zero ends the run. Every hit adds points, misses and bomb taps subtract them, and the difficulty algorithm raises spawn speed, bomb rate and drain rate over time while easing off if your accuracy drops.",
  },
  {
    q: "Do the games work on phones?",
    a: "Yes. The collection is designed portrait-first for touch screens with multi-touch support, and the games also work with a mouse on desktop. Each mini game is a short session — about 30 seconds a level — made for quick breaks.",
  },
  {
    q: "How many levels does POW! FRUIT have?",
    a: "Six levels of about 30 seconds each — Circle Pop, Mash Madness, Hold & Drag, Swipe Slice, Bomb Party and the Dopamine Finale — plus the endless survival mode. Each level mixes the tap, mash, hold, swipe and drag mechanics differently, with four rotating power-ups from level 2: slow-mo, screen clear, double points and a shield.",
  },
];

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};
