import { createFileRoute } from "@tanstack/react-router";
import { blogPosts } from "../blog";
import { breadcrumbJsonLd, canonical, href, pageMeta } from "../site";

const title = "POW! ARCADE Blog — Mini Game Dev Notes & HTML5 Monetization";
const description =
  "POW! ARCADE dev blog: mini game design notes, how HTML5 games make money on portals, multi-platform tech and POW! FRUIT guides.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: pageMeta(title, description, "/blog"),
    links: [
      { rel: "canonical", href: canonical("/blog") },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "POW! ARCADE Blog RSS",
        href: canonical("/feed.xml"),
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd("Blog", "/blog")),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "POW! ARCADE Blog",
          url: canonical("/blog"),
          description,
          blogPost: blogPosts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: canonical(`/blog/${p.slug}`),
            datePublished: p.date,
          })),
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-gutter-lg px-gutter-md lg:px-gutter-lg">
      <section className="text-center">
        <h1 className="font-display text-display-md-mobile text-on-surface lg:text-display-md">
          Dev Blog
        </h1>
        <p className="mx-auto max-w-2xl font-body text-body-lg text-on-surface-variant">
          How the collection is designed, built and (hopefully) monetized —
          plus guides for the games themselves.
        </p>
      </section>
      <section className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
        {blogPosts.map((p) => (
          <article
            key={p.slug}
            className="comic-shadow flex flex-col overflow-hidden rounded-xl border-2 border-ink bg-surface-lowest"
          >
            <a href={href(`blog/${p.slug}`)} aria-label={p.title}>
              <img
                src={href(p.image.src)}
                width={p.image.width}
                height={p.image.height}
                loading="lazy"
                alt={p.image.alt}
                className="aspect-[16/9] w-full object-cover object-center"
              />
            </a>
            <div className="flex flex-1 flex-col gap-gutter-sm p-gutter-lg">
              <p className="font-label text-label-sm text-on-surface-variant">
                <time dateTime={p.date}>{p.date}</time> · {p.minutes} min read ·{" "}
                {p.tags.join(" · ")}
              </p>
              <h2 className="font-headline text-headline-md text-on-surface">
                <a className="no-underline hover:underline" href={href(`blog/${p.slug}`)}>
                  {p.title}
                </a>
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {p.description}
              </p>
              <a href={href(`blog/${p.slug}`)} className="btn-ghost mt-auto self-start">
                Read article
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
