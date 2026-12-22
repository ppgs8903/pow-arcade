import { createFileRoute, notFound } from "@tanstack/react-router";
import { blogPostBySlug, blogPosts } from "../blog";
import { breadcrumbJsonLd, canonical, href } from "../site";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blogPostBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.post;
    if (!p) return {};
    const url = canonical(`/blog/${p.slug}`);
    const image = canonical(`/${p.image.src}`);
    return {
      meta: [
        { title: p.seoTitle },
        { name: "description", content: p.description },
        { property: "og:type", content: "article" },
        { property: "og:title", content: p.seoTitle },
        { property: "og:description", content: p.description },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { property: "og:image:alt", content: p.image.alt },
        { property: "article:published_time", content: p.date },
        { property: "article:tag", content: p.tags.join(", ") },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: p.seoTitle },
        { name: "twitter:description", content: p.description },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: p.title,
            description: p.description,
            image,
            datePublished: p.date,
            dateModified: p.date,
            author: { "@type": "Organization", name: "POW! ARCADE", url: canonical("/") },
            publisher: { "@type": "Organization", name: "POW! ARCADE", logo: { "@type": "ImageObject", url: canonical("/icon-512.png") } },
            mainEntityOfPage: url,
            keywords: p.tags.join(", "),
            inLanguage: "en",
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            ...breadcrumbJsonLd(p.title, `/blog/${p.slug}`),
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "POW! ARCADE", item: canonical("/") },
              { "@type": "ListItem", position: 2, name: "Blog", item: canonical("/blog") },
              { "@type": "ListItem", position: 3, name: p.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: BlogArticle,
});

function BlogArticle() {
  const { post: p } = Route.useLoaderData();
  const others = blogPosts.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <article className="mx-auto flex w-full max-w-4xl flex-col gap-gutter-lg px-gutter-md pt-gutter-lg lg:px-gutter-lg">
      <nav aria-label="Breadcrumb" className="pb-gutter-md font-label text-label-sm text-on-surface-variant">
        <a href={href("/")}>Home</a> / <a href={href("blog")}>Blog</a> /{" "}
        <span aria-current="page">{p.tags[0]}</span>
      </nav>
      <header className="page-hero flex flex-col gap-gutter-sm">
        <h1 className="text-balance font-display text-display-md-mobile text-on-surface lg:text-display-md">
          {p.title}
        </h1>
        <p className="font-label text-label-sm text-on-surface-variant">
          By POW! ARCADE · <time dateTime={p.date}>{p.date}</time> · {p.minutes} min read ·{" "}
          {p.tags.join(" · ")}
        </p>
        <img
          src={href(p.image.src)}
          width={p.image.width}
          height={p.image.height}
          alt={p.image.alt}
          className="comic-shadow mx-auto max-h-[520px] w-full rounded-xl border-2 border-ink object-cover object-center"
        />
      </header>

      <div className="site-prose comic-shadow rounded-xl border-2 border-ink bg-surface-lowest px-gutter-lg py-gutter-md lg:px-gutter-xl">
        {p.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((para) => (
              <p key={para.slice(0, 40)}>{para}</p>
            ))}
            {s.list && (
              <ul>
                {s.list.map((item) => (
                  <li key={item.slice(0, 40)}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <p>
          <a href={href("pow-fruit")}>Play POW! FRUIT</a> ·{" "}
          <a href={href("how-to-play")}>How to play</a> ·{" "}
          <a href={href("platforms")}>Where to play</a> ·{" "}
          <a href={href("faq")}>FAQ</a>
        </p>
      </div>

      <section className="pt-gutter-lg" aria-label="More articles">
        <h2 className="pb-gutter-md font-headline text-headline-lg text-on-surface">
          More from the blog
        </h2>
        <div className="candy-grid">
          {others.map((o) => (
            <article key={o.slug} className="game-card comic-shadow flex flex-col overflow-hidden rounded-xl border-2 border-ink bg-surface-lowest">
              <a href={href(`blog/${o.slug}`)} aria-label={o.title}>
                <img src={href(o.image.src)} width={o.image.width} height={o.image.height} loading="lazy" alt={o.image.alt} className="aspect-[16/9] w-full object-cover object-center" />
              </a>
              <div className="flex flex-1 flex-col gap-gutter-sm p-gutter-md">
                <h3 className="font-headline text-title-lg text-on-surface">
                  <a className="no-underline hover:underline" href={href(`blog/${o.slug}`)}>{o.title}</a>
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">{o.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}
