import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import siteCss from "../site.css?url";
import { Header } from "../components/Header";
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
      { name: "theme-color", content: "#b7004f" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Boogaloo&family=Capriola&family=Courier+Prime:wght@700&display=swap",
      },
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
      <body className="bg-surface font-body text-on-surface antialiased">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex flex-1 flex-col gap-section pb-section">{children}</main>
          <footer className="border-t-2 border-ink bg-inverse-surface py-gutter-lg text-inverse-on-surface">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-gutter-md px-gutter-md lg:px-gutter-lg">
              <p className="text-balance font-body text-body-md">
                POW! ARCADE — Free online mini games. Featured: POW! FRUIT (砰砰果拳).
              </p>
              <p className="font-label text-label-sm text-fever-gold">
                Pure HTML · No backend · Instant play
              </p>
            </div>
          </footer>
        </div>
        <Scripts />
      </body>
    </html>
  );
}

export function RootComponent() {
  return <Outlet />;
}
