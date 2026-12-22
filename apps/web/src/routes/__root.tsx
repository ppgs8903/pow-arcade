import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import appCss from "@pow-arcade/pow-fruit/styles.css?url";
import siteCss from "../site.css?url";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, canonical, href } from "../site";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content:
          "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover",
      },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      {
        name: "keywords",
        content:
          "free online mini games, mini games collection, browser arcade games no download, free games to play in browser, fruit punching game, tap mash hold swipe game, endless survival game, reflex game online, 小游戏集合, 砰砰果拳",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:url", content: canonical("/") },
      { property: "og:image", content: canonical("/og-image.png") },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "POW! ARCADE mini games collection — featured game POW! FRUIT, punch the fruit in your browser" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: canonical("/og-image.png") },
      { name: "theme-color", content: "#ff2e88" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: siteCss },
      { rel: "icon", href: href("icon.svg"), type: "image/svg+xml" },
      { rel: "manifest", href: href("manifest.webmanifest") },
    ],
  }),
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 bg-ink px-4 py-3 font-display text-cream sm:px-5">
          <Link
            to="/"
            className="text-lg font-extrabold tracking-wide text-pow-yellow no-underline sm:text-xl"
          >
            POW! ARCADE
          </Link>
          <nav
            aria-label="Site"
            className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[15px] font-extrabold sm:gap-x-5 sm:text-base"
          >
            <Link to="/games" className="text-cream no-underline hover:text-pow-yellow">
              Games
            </Link>
            <Link to="/" className="text-cream no-underline hover:text-pow-yellow">
              Play featured
            </Link>
            <Link to="/how-to-play" className="text-cream no-underline hover:text-pow-yellow">
              How to play
            </Link>
            <Link to="/faq" className="text-cream no-underline hover:text-pow-yellow">
              FAQ
            </Link>
          </nav>
        </header>
        {children}
        <footer className="bg-ink px-4 py-6 text-center font-site text-sm text-cream">
          <p className="mx-auto max-w-2xl">
            POW! ARCADE — a free online mini games collection for your
            browser. Featured game: POW! FRUIT （砰砰果拳）. No download, no
            sign-up.
          </p>
        </footer>
        <Scripts />
      </body>
    </html>
  );
}

export function RootComponent() {
  return <Outlet />;
}
