import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import siteCss from "../site.css?url";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, canonical, href } from "../site";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content:
          "width=device-width, initial-scale=1.0, viewport-fit=cover",
      },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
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
      { rel: "icon", href: href("favicon-96.png"), type: "image/png", sizes: "96x96" },
      { rel: "icon", href: href("favicon-48.png"), type: "image/png", sizes: "48x48" },
      { rel: "apple-touch-icon", href: href("apple-touch-icon.png"), sizes: "180x180" },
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
        <a href="#main-content" className="skip-link">Skip to content</a>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main id="main-content" className="flex flex-1 flex-col gap-section overflow-x-clip pb-section [&>*:first-child]:mt-0">{children}</main>
          <Footer />
        </div>
        <Scripts />
      </body>
    </html>
  );
}

export function RootComponent() {
  return <Outlet />;
}
