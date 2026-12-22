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
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, canonical } from "../site";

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
      { rel: "icon", href: "icon.svg", type: "image/svg+xml" },
      { rel: "manifest", href: "manifest.webmanifest" },
      { rel: "canonical", href: canonical("/") },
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
        <header className="site-nav">
          <Link to="/" className="site-logo">POW! ARCADE</Link>
          <nav aria-label="Site">
            <Link to="/games">Games</Link>
            <Link to="/">Play featured</Link>
            <Link to="/how-to-play">How to play</Link>
            <Link to="/faq">FAQ</Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <p>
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
